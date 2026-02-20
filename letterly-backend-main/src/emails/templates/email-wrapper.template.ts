export const emailWrapperTemplate = `
<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" style="margin: 0; padding: 0; width: 100%;">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="x-apple-disable-message-reformatting">
    <meta name="color-scheme" content="light dark">
    <meta name="supported-color-schemes" content="light dark">
    <title>Letterly Notification</title>
    <!--[if mso]>
    <noscript>
        <xml>
            <o:OfficeDocumentSettings>
                <o:PixelsPerInch>96</o:PixelsPerInch>
            </o:OfficeDocumentSettings>
        </xml>
    </noscript>
    <![endif]-->
    <style>
        @media screen and (max-width: 600px) {
            .responsive-table { width: 100% !important; }
            .responsive-padding { padding: 30px 20px !important; }
            .responsive-font { font-size: 24px !important; }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; width: 100% !important; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; background-color: #f4f4f4;">
    <center style="width: 100%; background-color: #ffffff; padding: 40px 0;">
        <table align="center" role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="margin: auto; width: 100%; max-width: 600px; overflow: hidden; background-color: #ffffff;" class="responsive-table dark-mode">
            <!-- Header with background and logo -->
            <tr>
                <td background="{{frontendUrl}}/assets/mail-header-background.png" bgcolor="#ED39CB" valign="top" style="background-position: center center; background-repeat: no-repeat; background-size: cover;">
                    <!--[if gte mso 9]>
                    <v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:600px;">
                    <v:fill type="tile" src="/api/placeholder/600/200" color="#ED39CB" />
                    <v:textbox inset="0,0,0,0">
                    <![endif]-->
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                        <tr>
                            <td style="padding: 0px 20px 40px 20px; text-align: center;">
                                <img src="{{frontendUrl}}/assets/mail-logo-letterly.png" alt="Letterly" width="262" height="110" style="width: 262; height: auto; max-width: 262px; display: inline-block; border: 0;">
                            </td>
                        </tr>
                    </table>
                    <!--[if gte mso 9]>
                    </v:textbox>
                    </v:rect>
                    <![endif]-->
                </td>
            </tr>

            <!-- Content -->
            <tr>
                <td style="padding: 40px 60px; background-color: #F9F9FB;" class="responsive-padding dark-mode">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                        <tr>
                            <td style="font-family: Arial, sans-serif; font-size: 18px; line-height: 1.6; color: #060606;" class="dark-mode-text">
                                {{{body}}}
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>

            <!-- Footer -->
            <tr>
                <td style="background-color: #ffffff; padding: 40px 20px; text-align: center;" class="dark-mode-footer">
                    <img src="{{frontendUrl}}/assets/logo-letterly.png" alt="Letterly" width="150" height="50" style="width: 150px; height: auto; max-width: 150px; border-radius: 10px; display: inline-block; border: 0;">
                    <p style="margin: 0 0 20px 0; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.5; color: #666666;">
                        © {{currentYear}} {{organization.name}}. All rights reserved.
                    </p>
                    <p style="margin: 0; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.5; color: #666666;">
                        If you have any questions, please contact us at<br>
                        <a href="mailto:support@letterly.io" style="color: #C900A1; text-decoration: none;">support@letterly.io</a>
                    </p>
                </td>
            </tr>
        </table>
    </center>
</body>
</html>
`;
