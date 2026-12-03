(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,494195,e=>{"use strict";var t=e.i(187060),s=e.i(378571),r=e.i(113457);e.s(["f",0,({term:e,explanation:n,className:i})=>(0,t.jsx)(r.Tooltip,{delay:100,content:n,className:(0,s.f)("cursor-help appearance-none border-0 bg-transparent p-0 text-inherit underline decoration-dotted underline-offset-2",i),children:e})])},914313,e=>{"use strict";var t=e.i(187060),s=e.i(347692);e.s(["f",0,e=>(0,t.jsx)(s.f,{...e,children:(0,t.jsx)("path",{fill:"currentColor",d:"M12.001 2c5.522 0 10 4.477 10 10s-4.478 10-10 10-10-4.477-10-10 4.477-10 10-10m0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 7a1 1 0 0 1 1 1v3.227a.5.5 0 0 0 .21.407l2.871 2.053a1 1 0 1 1-1.162 1.627l-3.291-2.351a1.5 1.5 0 0 1-.628-1.22V8a1 1 0 0 1 1-1"})})])},667603,e=>{"use strict";var t=e.i(187060),s=e.i(347692);e.s(["f",0,e=>(0,t.jsx)(s.f,{...e,children:(0,t.jsx)("path",{fill:"currentColor",d:"M12 2c.34 0 .546.366.425.685a6.4 6.4 0 0 0-.338 1.249C12.08 3.974 12.042 4 12 4c-.215 0-.949.226-1.747 1.823-.585 1.17-1.028 2.78-1.188 4.65a.49.49 0 0 0 .492.527h3.9c.324 0 .626.159.824.415.445.574.893 1.05 1.284 1.42l.043.041.046.04.134.115.043.037.045.036q.189.147.389.27c.374.23.636.632.582 1.068a16 16 0 0 1-.79 3.396c-.162.452.302.888.688.602a8 8 0 0 0 2.898-4.083c.103-.336.356-.605.674-.755q.425-.2.807-.498l.045-.036.043-.037.134-.115.046-.04.044-.041c.2-.19.534-.047.505.227C21.411 18.087 17.164 22 12 22 6.477 22 2 17.523 2 12S6.477 2 12 2M9.557 13a.49.49 0 0 0-.492.527c.16 1.87.603 3.48 1.188 4.65C11.05 19.774 11.785 20 12 20s.949-.226 1.747-1.823c.585-1.17 1.028-2.78 1.188-4.65a.49.49 0 0 0-.492-.527zM4.63 13c-.3 0-.535.264-.477.559a8 8 0 0 0 3.1 4.88c.387.286.85-.15.687-.602-.455-1.265-.768-2.75-.887-4.362A.51.51 0 0 0 6.549 13zM18.5 1a4 4 0 0 1 4 4c0 2.854-1.61 4.904-2.786 6.022l-.134.115a1.73 1.73 0 0 1-2.16 0l-.134-.116C16.11 9.904 14.5 7.855 14.5 5a4 4 0 0 1 4-4M7.941 6.162c.163-.452-.3-.888-.687-.602a8 8 0 0 0-3.1 4.881.474.474 0 0 0 .477.559h1.918a.51.51 0 0 0 .505-.475c.119-1.611.431-3.098.887-4.363M18.5 3a2 2 0 0 0-2 2c0 1.953 1.044 3.454 2 4.411.956-.957 2-2.458 2-4.411a2 2 0 0 0-2-2m0 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2"})})])},788850,e=>{"use strict";var t=e.i(487028);let s="re_xxxxxxxxx",r="onboarding@resend.dev",n="delivered@resend.dev",i="Hello World",a="<strong>it works!</strong>";t.f;let d=`# Add these attributes to your settings.py file:
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
RESEND_SMTP_HOST = 'smtp.resend.com'
RESEND_SMTP_PORT = 587
RESEND_SMTP_USERNAME = 'resend'
RESEND_SMTP_PASSWORD = '${s}'

# Use Django's get_connection and EmailMessage:
with get_connection(
    host=settings.RESEND_SMTP_HOST,
    port=settings.RESEND_SMTP_PORT,
    username=settings.RESEND_SMTP_USERNAME,
    password=settings.RESEND_SMTP_PASSWORD,
    use_tls=True,
    ) as connection:
        r = EmailMessage(
            from_email="${r}",
            subject="${i}",
            to=["${n}"],
            body=message,
            connection=connection).send()
`,o=`// Add this to your .env file:
MAIL_MAILER=smtp
MAIL_HOST=smtp.resend.com
MAIL_PORT=587
MAIL_ENCRYPTION=tls
MAIL_USERNAME=resend
MAIL_PASSWORD=${s}`,l=`<?php

require __DIR__ . '/vendor/autoload.php';

use PHPMailer\\PHPMailer\\PHPMailer;
use PHPMailer\\PHPMailer\\Exception;

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = 'smtp.resend.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'resend';
    $mail->Password = '${s}';
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    $mail->isHTML(true);
    $mail->setFrom('${r}');
    $mail->addAddress('${n}');
    $mail->Subject = '${i}';
    $mail->Body = '${a}';

    $mail->send();
    echo 'Email successfully sent';
} catch (Exception $e) {
    error_log('Mailer Error: ' . $mail->ErrorInfo);
    echo 'There was an error sending the email.';
}`,m=`import NextAuth from 'next-auth';
import EmailProvider from 'next-auth/providers/email';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default NextAuth({
  // Email magic links require a database adapter (Prisma shown; Drizzle, etc. also work)
  adapter: PrismaAdapter(prisma),
  providers: [
    EmailProvider({
      server: {
        host: process.env.EMAIL_SERVER_HOST,
        port: Number(process.env.EMAIL_SERVER_PORT),
        secure: true,
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      },
      from: process.env.EMAIL_FROM,
    }),
  ],
});

// Add this to your .env file:
// EMAIL_SERVER_USER=resend
// EMAIL_SERVER_PASSWORD=${s}
// EMAIL_SERVER_HOST=smtp.resend.com
// EMAIL_SERVER_PORT=465
// EMAIL_FROM=${r}`,c=`import nodemailer from 'nodemailer';

async function main() {
  const transporter = nodemailer.createTransport({
    host: 'smtp.resend.com',
    secure: true,
    port: 465,
    auth: {
      user: 'resend',
      pass: '${s}',
    },
  });

  const info = await transporter.sendMail({
    from: '${r}',
    to: '${n}',
    subject: '${i}',
    html: '${a}',
  });

  console.log('Message sent: %s', info.messageId);
}

main().catch(console.error);`,h=`# Add this to config/environments/environment.rb:
config.action_mailer.delivery_method = :smtp
config.action_mailer.smtp_settings = {
  :address   => 'smtp.resend.com',
  :port      => 465,
  :user_name => 'resend',
  :password  => '${s}',
  :tls => true
}

# Create class definition on app/mailers/user_mailer.rb:
class UserMailer < ApplicationMailer
  default from: '${r}'
  def welcome_email
    @user = params[:user]
    @url = 'http://example.com/login'
    mail(to: ["${n}"], subject: '${i}')
  end
end`;t.f;let p=`claude plugin install resend@claude-plugins-official

# Then run /mcp in Claude Code to complete authentication. `,x=`/install-plugin resend

# Then add RESEND_API_KEY so Grok Bot can send on your behalf.`,g="https://mcp.resend.com/mcp",u=`openclaw mcp add resend --url ${g} --transport streamable-http`,f=`codex mcp add resend --url ${g}`,v=`{
  "mcpServers": {
    "resend": {
      "transport": "HTTP",
      "url": "${g}"
    }
  }
}`,E=`{
  "mcpServers": {
    "resend": {
      "httpUrl": "${g}"
    }
  }
}`,_=`{
  "mcpServers": {
    "resend": {
      "serverUrl": "${g}"
    }
  }
}`,R=`{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "resend": {
      "type": "remote",
      "url": "${g}",
      "enabled": true
    }
  }
}`,A=`{
  "resend": {
    "serverUrl": "${g}"
  }
}`,b=`{
  "context_servers": {
    "resend": {
      "url": "${g}"
    }
  }
}`,S=`curl -fsSL https://fx.sh/setup.sh | bash
fx mcp add --transport http resend ${g}`,w=`import { Resend } from 'resend';

const resend = new Resend('re_xxxxxxxxx');

await resend.emails.send({
  from: 'Acme <onboarding@resend.dev>',
  to: ['delivered@resend.dev'],
  subject: 'hello world',
  html: '<p>it works!</p>',
--highlight-start
  scheduledAt: 'in 1 min',
--highlight-end
});`,M=`import resend

resend.api_key = "re_xxxxxxxxx"

params: resend.Emails.SendParams = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "hello world",
  "html": "<p>it works!</p>",
--highlight-start
  "scheduled_at": "in 1 min"
--highlight-end
}

resend.Emails.send(params)`,y=`$resend = Resend::client('re_xxxxxxxxx');

$resend->emails->send([
  'from' => 'Acme <onboarding@resend.dev>',
  'to' => ['delivered@resend.dev'],
  'subject' => 'hello world',
  'html' => '<p>it works!</p>',
--highlight-start
  'scheduled_at' => 'in 1 min'
--highlight-end
]);`,P=`require "resend"

Resend.api_key = "re_xxxxxxxxx"

params = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "hello world",
  "html": "<p>it works!</p>",
--highlight-start
  "scheduled_at": "in 1 min"
--highlight-end
}

Resend::Emails.send(params)`,T=`import (
	"context"
	"fmt"

	"${t.f}"
)

func main() {
  ctx := context.TODO()
  client := resend.NewClient("re_xxxxxxxxx")

  params := &resend.SendEmailRequest{
    From:        "Acme <onboarding@resend.dev>",
    To:          []string{"delivered@resend.dev"},
    Subject:     "hello world",
    Html:        "<p>it works!</p>",
--highlight-start
    ScheduledAt: "in 1 min",
--highlight-end
  }

  sent, err := client.Emails.SendWithContext(ctx, params)

  if err != nil {
    panic(err)
  }
  fmt.Println(sent.Id)
}`,$=`use resend_rs::types::CreateEmailBaseOptions;
use resend_rs::{Resend, Result};

#[tokio::main]
async fn main() -> Result<()> {
  let resend = Resend::new("re_xxxxxxxxx");

  let from = "Acme <onboarding@resend.dev>";
  let to = ["delivered@resend.dev"];
  let subject = "hello world";

  let email = CreateEmailBaseOptions::new(from, to, subject)
    .with_html("<p>it works!</p>")
--highlight-start
    .with_scheduled_at("in 1 min");
--highlight-end

  let _email = resend.emails.send(email).await?;

  Ok(())
}`,j=`import com.resend.*;
import com.resend.core.exception.ResendException;
import com.resend.services.emails.model.CreateEmailOptions;
import com.resend.services.emails.model.CreateEmailResponse;

public class Main {
    public static void main(String[] args) throws ResendException {
        Resend resend = new Resend("re_xxxxxxxxx");

        CreateEmailOptions params = CreateEmailOptions.builder()
                .from("Acme <onboarding@resend.dev>")
                .to("delivered@resend.dev")
                .subject("hello world")
                .html("<p>it works!</p>")
--highlight-start
                .scheduledAt("in 1 min")
--highlight-end
                .build();

        CreateEmailResponse data = resend.emails().send(params);
    }
}`,C=`using Resend;

IResend resend = ResendClient.Create( "re_xxxxxxxxx" );

var resp = await resend.EmailSendAsync( new EmailMessage()
{
    From = "Acme <onboarding@resend.dev>",
    To = "delivered@resend.dev",
    Subject = "hello world",
    HtmlBody = "<p>it works!</p>",
--highlight-start
    MomentSchedule = DateTime.UtcNow.AddMinutes( 1 ),
--highlight-end
} );
Console.WriteLine( "Email Id={0}", resp.Content );`,k=`curl -X POST 'https://api.resend.com/emails' \\
 -H 'Authorization: Bearer re_xxxxxxxxx' \\
 -H 'Content-Type: application/json' \\
 -d $'{
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "hello world",
  "html": "<p>it works!</p>",
--highlight-start
  "scheduled_at": "in 1 min"
--highlight-end
}'`,O=`resend emails send \\
  --from 'Acme <onboarding@resend.dev>' \\
  --to 'delivered@resend.dev' \\
  --subject 'hello world' \\
  --html '<p>it works!</p>' \\
--highlight-start
  --scheduled-at 'in 1 min'
--highlight-end`,I=`import { Resend } from 'resend';

const resend = new Resend('re_xxxxxxxxx');

await resend.emails.send({
  from: 'Acme <onboarding@resend.dev>',
  to: ['delivered@resend.dev'],
  subject: 'Receipt for your payment',
  html: '<p>Thanks for the payment</p>',
--highlight-start
  attachments: [
    {
      path: 'https://resend.com/static/sample/invoice.pdf',
      filename: 'invoice.pdf',
    },
  ],
--highlight-end
});`,N=`import resend

resend.api_key = "re_xxxxxxxxx"

--highlight-start
attachment: resend.Attachment = {
  "path": "https://resend.com/static/sample/invoice.pdf",
  "filename": "invoice.pdf",
}
--highlight-end

params: resend.Emails.SendParams = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "Receipt for your payment",
  "html": "<p>Thanks for the payment</p>",
--highlight-start
  "attachments": [attachment],
--highlight-end
}

resend.Emails.send(params)`,L=`$resend = Resend::client('re_xxxxxxxxx');

$resend->emails->send([
  'from' => 'Acme <onboarding@resend.dev>',
  'to' => ['delivered@resend.dev'],
  'subject' => 'Receipt for your payment',
  'html' => '<p>Thanks for the payment</p>',
--highlight-start
  'attachments' => [
    [
      'path' => 'https://resend.com/static/sample/invoice.pdf',
      'filename' => 'invoice.pdf'
    ]
  ]
--highlight-end
]);`,H=`require "resend"

Resend.api_key = "re_xxxxxxxxx"

params = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "Receipt for your payment",
  "html": "<p>Thanks for the payment</p>",
--highlight-start
  "attachments": [
    {
      "path": "https://resend.com/static/sample/invoice.pdf",
      "filename": 'invoice.pdf',
    }
  ]
--highlight-end
}

Resend::Emails.send(params)`,D=`import (
	"context"
	"fmt"

	"${t.f}"
)

func main() {
  ctx := context.TODO()
  client := resend.NewClient("re_xxxxxxxxx")

--highlight-start
  attachment := &resend.Attachment{
    Path:  "https://resend.com/static/sample/invoice.pdf",
    Filename: "invoice.pdf",
  }
--highlight-end

  params := &resend.SendEmailRequest{
      From:        "Acme <onboarding@resend.dev>",
      To:          []string{"delivered@resend.dev"},
      Subject:     "Receipt for your payment",
      Html:        "<p>Thanks for the payment</p>",
--highlight-start
      Attachments: []*resend.Attachment{attachment},
--highlight-end
  }

  sent, err := client.Emails.SendWithContext(ctx, params)

  if err != nil {
    panic(err)
  }
  fmt.Println(sent.Id)
}`,B=`use resend_rs::types::{Attachment, CreateEmailBaseOptions};
use resend_rs::{Resend, Result};

#[tokio::main]
async fn main() -> Result<()> {
  let resend = Resend::new("re_xxxxxxxxx");

  let from = "Acme <onboarding@resend.dev>";
  let to = ["delivered@resend.dev"];
  let subject = "Receipt for your payment";

--highlight-start
  let path = "https://resend.com/static/sample/invoice.pdf";
  let filename = "invoice.pdf";
--highlight-end

  let email = CreateEmailBaseOptions::new(from, to, subject)
    .with_html("<p>Thanks for the payment</p>")
--highlight-start
    .with_attachment(Attachment::from_path(path).with_filename(filename));
--highlight-end

  let _email = resend.emails.send(email).await?;

  Ok(())
}`,U=`import com.resend.*;
import com.resend.core.exception.ResendException;
import com.resend.services.emails.model.Attachment;
import com.resend.services.emails.model.CreateEmailOptions;
import com.resend.services.emails.model.CreateEmailResponse;

public class Main {
    public static void main(String[] args) throws ResendException {
        Resend resend = new Resend("re_xxxxxxxxx");

--highlight-start
        Attachment att = Attachment.builder()
                .path("https://resend.com/static/sample/invoice.pdf")
                .fileName("invoice.pdf")
                .build();
--highlight-end

        CreateEmailOptions params = CreateEmailOptions.builder()
                .from("Acme <onboarding@resend.dev>")
                .to("delivered@resend.dev")
                .subject("Receipt for your payment")
                .html("<p>Thanks for the payment</p>")
--highlight-start
                .attachments(att)
--highlight-end
                .build();

        CreateEmailResponse data = resend.emails().send(params);
    }
}`,F=`using Resend;
using System.Collections.Generic;

IResend resend = ResendClient.Create( "re_xxxxxxxxx" );

var message = new EmailMessage()
{
    From = "Acme <onboarding@resend.dev>",
    To = "delivered@resend.dev",
    Subject = "Receipt for your payment",
    HtmlBody = "<p>Thanks for the payment</p>",
};

message.Attachments = new List<EmailAttachment>();
--highlight-start
message.Attachments.Add( new EmailAttachment() {
  Filename = "invoice.pdf",
  Path = "https://resend.com/static/sample/invoice.pdf",
} );
--highlight-end

var resp = await resend.EmailSendAsync( message );
Console.WriteLine( "Email Id={0}", resp.Content );`,W=`curl -X POST 'https://api.resend.com/emails' \\
 -H 'Authorization: Bearer re_xxxxxxxxx' \\
 -H 'Content-Type: application/json' \\
 -d $'{
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "Receipt for your payment",
  "html": "<p>it works!</p>",
--highlight-start
  "attachments": [
    {
      "path": "https://resend.com/static/sample/invoice.pdf",
      "filename": "invoice.pdf"
    }
  ]
--highlight-end
}'`,q=`resend emails send \\
  --from 'Acme <onboarding@resend.dev>' \\
  --to 'delivered@resend.dev' \\
  --subject 'Receipt for your payment' \\
  --html '<p>it works!</p>' \\
--highlight-start
  --attachment 'https://resend.com/static/sample/invoice.pdf'
--highlight-end`;t.f,t.f,e.s(["k",0,_,"L",0,p,"i",0,f,"R",0,"/add-plugin resend","n",0,v,"d",0,d,"s",0,S,"u",0,E,"W",0,"copilot plugin install resend/resend-skills","t",0,x,"w",0,"hermes plugins install resend/resend-skills --enable","M",0,o,"K",0,m,"x",0,c,"h",0,u,"o",0,R,"v",0,l,"e",0,h,"f",0,g,"j",0,O,"l",0,k,"X",0,C,"y",0,T,"E",0,j,"G",0,w,"z",0,y,"Q",0,M,"S",0,P,"C",0,$,"a",0,q,"I",0,W,"N",0,F,"A",0,D,"p",0,U,"_",0,I,"O",0,L,"P",0,N,"m",0,H,"D",0,B,"T",0,A,"q",0,b])},487028,e=>{"use strict";e.s(["f",0,"github.com/resend/resend-go/v4"])},839029,e=>{"use strict";var t=e.i(187060),s=e.i(490054),r=e.i(767174),n=e.i(251969),i=e.i(378571);e.s(["f",0,{Root:function({children:e,className:r,...n}){return(0,t.jsx)(s.f.Root,{...n,className:(0,i.f)("relative inline-flex shrink-0 overflow-hidden rounded-full",r),children:e})},Fallback:function({children:e,className:s,delayMs:n=0,...a}){let d="string"==typeof e?e.charAt(0):e?.toString().charAt(0),o=d&&0!==d.length?d:"#";return(0,t.jsx)(r.f.Fallback,{...a,className:(0,i.f)("flex h-full w-full items-center justify-center rounded-full bg-slate-3 text-slate-11 font-medium uppercase",s),delay:n,children:(0,t.jsx)("span",{children:o})})},Image:function({className:e,src:s,alt:r,...a}){return s?(0,t.jsx)(n.f.Image,{src:s,alt:r,className:(0,i.f)("h-full w-full object-cover object-center",e),...a}):null}}])}]);

//# sourceMappingURL=1m97oojf18yyh.js.map