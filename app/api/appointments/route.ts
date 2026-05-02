import { NextResponse } from "next/server";
import { setDefaultResultOrder } from "node:dns";
import { Pool } from "pg";

export const runtime = "nodejs";

setDefaultResultOrder("ipv4first");

let pool: Pool | undefined;

function getPool() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("缺少 DATABASE_URL，请配置 Supabase PostgreSQL Session Pool 连接串。");
  }

  pool ??= new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });

  return pool;
}

function requiredText(value: unknown) {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const customerName = requiredText(body.customerName);
    const phone = requiredText(body.phone);
    const appointmentDate = requiredText(body.appointmentDate);
    const appointmentTime = requiredText(body.appointmentTime);
    const serviceType = requiredText(body.serviceType);

    if (!customerName || !phone || !appointmentDate || !appointmentTime || !serviceType) {
      return NextResponse.json({ error: "请完整填写联系人、电话、日期、时间和服务项目。" }, { status: 400 });
    }

    const result = await getPool().query(
      `
        insert into public.appointments (
          customer_name,
          phone,
          email,
          appointment_date,
          appointment_time,
          service_type,
          notes,
          form_payload,
          source
        )
        values ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9)
        returning id, status, created_at
      `,
      [
        customerName,
        phone,
        requiredText(body.email),
        appointmentDate,
        appointmentTime,
        serviceType,
        requiredText(body.notes),
        JSON.stringify(body),
        "web_form",
      ],
    );

    return NextResponse.json({ appointment: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Failed to create appointment", error);
    return NextResponse.json(
      { error: "预约暂时无法提交，请检查后端数据库连接配置后再试。" },
      { status: 500 },
    );
  }
}
