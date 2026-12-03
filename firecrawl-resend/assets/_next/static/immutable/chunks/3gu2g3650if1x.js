(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,494195,e=>{"use strict";var t=e.i(187060),s=e.i(378571),n=e.i(113457);e.s(["f",0,({term:e,explanation:r,className:i})=>(0,t.jsx)(n.Tooltip,{delay:100,content:r,className:(0,s.f)("cursor-help appearance-none border-0 bg-transparent p-0 text-inherit underline decoration-dotted underline-offset-2",i),children:e})])},788850,e=>{"use strict";var t=e.i(487028);let s="re_xxxxxxxxx",n="onboarding@resend.dev",r="delivered@resend.dev",i="Hello World",a="<strong>it works!</strong>";t.f;let d=`# Add these attributes to your settings.py file:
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
            from_email="${n}",
            subject="${i}",
            to=["${r}"],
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
    $mail->setFrom('${n}');
    $mail->addAddress('${r}');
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
// EMAIL_FROM=${n}`,h=`import nodemailer from 'nodemailer';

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
    from: '${n}',
    to: '${r}',
    subject: '${i}',
    html: '${a}',
  });

  console.log('Message sent: %s', info.messageId);
}

main().catch(console.error);`,c=`# Add this to config/environments/environment.rb:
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
  default from: '${n}'
  def welcome_email
    @user = params[:user]
    @url = 'http://example.com/login'
    mail(to: ["${r}"], subject: '${i}')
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
});`,y=`import resend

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

resend.Emails.send(params)`,P=`$resend = Resend::client('re_xxxxxxxxx');

$resend->emails->send([
  'from' => 'Acme <onboarding@resend.dev>',
  'to' => ['delivered@resend.dev'],
  'subject' => 'hello world',
  'html' => '<p>it works!</p>',
--highlight-start
  'scheduled_at' => 'in 1 min'
--highlight-end
]);`,M=`require "resend"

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
}`,C=`import com.resend.*;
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
}`,O=`using Resend;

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
}'`,j=`resend emails send \\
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
});`,L=`import resend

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

resend.Emails.send(params)`,N=`$resend = Resend::client('re_xxxxxxxxx');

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
}`,W=`using Resend;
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
Console.WriteLine( "Email Id={0}", resp.Content );`,F=`curl -X POST 'https://api.resend.com/emails' \\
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
}'`,V=`resend emails send \\
  --from 'Acme <onboarding@resend.dev>' \\
  --to 'delivered@resend.dev' \\
  --subject 'Receipt for your payment' \\
  --html '<p>it works!</p>' \\
--highlight-start
  --attachment 'https://resend.com/static/sample/invoice.pdf'
--highlight-end`;t.f,t.f,e.s(["k",0,_,"L",0,p,"i",0,f,"R",0,"/add-plugin resend","n",0,v,"d",0,d,"s",0,S,"u",0,E,"W",0,"copilot plugin install resend/resend-skills","t",0,x,"w",0,"hermes plugins install resend/resend-skills --enable","M",0,o,"K",0,m,"x",0,h,"h",0,u,"o",0,R,"v",0,l,"e",0,c,"f",0,g,"j",0,j,"l",0,k,"X",0,O,"y",0,T,"E",0,C,"G",0,w,"z",0,P,"Q",0,y,"S",0,M,"C",0,$,"a",0,V,"I",0,F,"N",0,W,"A",0,D,"p",0,U,"_",0,I,"O",0,N,"P",0,L,"m",0,H,"D",0,B,"T",0,A,"q",0,b])},487028,e=>{"use strict";e.s(["f",0,"github.com/resend/resend-go/v4"])}]);

//# sourceMappingURL=3plhbxy_bhlbx.js.map