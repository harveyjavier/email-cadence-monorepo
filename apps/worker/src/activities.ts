export async function sendEmail({
  to,
  subject,
  body,
}: {
  to: string;
  subject: string;
  body: string;
}) {
  console.log(`Mock sending email to ${to}: Subject - ${subject}, Body - ${body}`);
  return {
    success: true,
    messageId: `mock_${Math.random().toString(36).substring(2)}`,
    timestamp: Date.now(),
  };
}
