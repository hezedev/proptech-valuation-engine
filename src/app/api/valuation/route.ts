import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize the email engine with your secret key
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    // 1. Read the data sent from the frontend
    const body = await request.json();
    const { email, zipcode, size, estimate } = body;

    // 2. Instruct Resend to send the email
    // (Note: Resend allows sending from 'onboarding@resend.dev' for free testing)
    await resend.emails.send({
      from: 'Kladensky Valuation <onboarding@resend.dev>',
      to: email, 
      subject: 'Your Property Valuation Estimate',
      html: `
        <div style="font-family: sans-serif; color: #333;">
          <h2>Your Kladensky Estimate is Ready</h2>
          <p>Thank you for inquiring about your property in the <strong>${zipcode}</strong> area.</p>
          <p>Based on a living space of ${size}m², your estimated baseline value is:</p>
          <h1 style="color: #18181b;">€${estimate.toLocaleString()}</h1>
          <hr />
          <p style="font-size: 12px; color: #71717a;">This is an automated estimate. A Kladensky representative will reach out shortly.</p>
        </div>
      `,
    });

    // 3. Tell the frontend it was a success!
    return NextResponse.json({ success: true, message: "Email sent successfully" });

  } catch (error) {
    console.error("Email Error:", error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}