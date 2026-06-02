import { getBeszelMetrics, getBeszelSystemHealth } from '@/lib/clients/beszel/client';
import config from '@/lib/config';
import { getServerPB } from '@/lib/pb';
import { NextResponse } from 'next/server';
import { AuthModel, ClientResponseError } from 'pocketbase';

export async function GET(request: Request) {
    try {
        const authHeader = request.headers.get('authorization');
        if (!authHeader?.startsWith('Bearer ')) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const token = authHeader.split(' ')[1];
        const pb = getServerPB();
        pb.authStore.save(token, null);

        let authModel;

        try {
            authModel = await pb.collection('users').authRefresh();
        } catch (error) {
            if (error instanceof ClientResponseError && error.status === 401) {
                return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
            }

            throw error;
        }

        const configRecord = await pb.collection('userConfig').getFirstListItem(
            `associatedUserId="${authModel.record.id}"`
        );

        const beszelConfig = configRecord.config?.integrations?.Beszel;
        
        if (!beszelConfig || !beszelConfig.server_location || !beszelConfig.pb_email || !beszelConfig.pb_password) {
            return NextResponse.json({ error: 'Beszel integration not configured' }, { status: 404 });
        }

        //  decode API credentials
        const serverLocation = Buffer.from(beszelConfig.server_location, "base64").toString("utf8");
        const pbAdminEmail = Buffer.from(beszelConfig.pb_email, "base64").toString("utf8");
        const pbAdminPassword = Buffer.from(beszelConfig.pb_password, "base64").toString("utf8");
        
        const metrics = await getBeszelMetrics(
            {url: serverLocation, pb_email: pbAdminEmail, pb_password: pbAdminPassword, allowInsecureCerts: config.allowInsecureCertsForIntegrationUrls}
        )

        // full list mapped
        return NextResponse.json(metrics, { status: 200 });


    } catch (error) {
        console.error('Error fetching beszel metrics:', error);
        return NextResponse.json({ error: 'Failed to fetch beszel metrics' }, { status: 500 });
    }
}
