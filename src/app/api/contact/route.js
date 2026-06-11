import { NextResponse } from "next/server";
import { Resend } from "resend";

import { connectDB } from "../../../../lib/mongodb";
import Contact from "../../../../models/Contact";
import { contactSchema } from "../../../../lib/contactSchema";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const body = await request.json();

    const validated = contactSchema.parse(body);

    await connectDB();

    const contact = await Contact.create(validated);

    const fullName = `${validated.firstName} ${validated.lastName}`;

    // ADMIN EMAIL

    await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: process.env.ADMIN_EMAIL,
      subject: `New Contact Inquiry - ${fullName}`,
      html: `
        <h2>New Contact Submission</h2>

        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${validated.email}</p>
        <p><strong>Phone:</strong> ${validated.phone || "N/A"}</p>
        <p><strong>Practice:</strong> ${validated.practiceName || "N/A"}</p>
        <p><strong>Providers:</strong> ${validated.providers || "N/A"}</p>

        <hr />

        <p>${validated.message}</p>
      `,
    });

    // USER EMAIL

    await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: validated.email,
      subject: "We Received Your Inquiry",
      html: `
        <h2>Thank You ${validated.firstName}</h2>

        <p>
          We have received your inquiry successfully.
        </p>

        <p>
          A SynovoLabsCare specialist will contact you
          within one business day.
        </p>

        <br />

        <p>Regards,</p>
        <p>SynovoLabsCare Team</p>
      `,
    });

    return NextResponse.json({
      success: true,
      id: contact._id,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          error?.errors?.[0]?.message ||
          error.message ||
          "Something went wrong",
      },
      {
        status: 400,
      }
    );
  }
}