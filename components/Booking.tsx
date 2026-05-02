"use client";

import { FormEvent, useMemo, useState } from "react";
import { contactItems } from "./site-data";

const serviceOptions = ["基础洗护", "精修造型", "猫咪安抚洗护", "草本护肤"];
const timeOptions = ["10:00", "11:30", "13:30", "15:00", "16:30", "18:30"];

type SubmitState = "idle" | "submitting" | "success" | "error";

export function Booking() {
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");
  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error ?? "预约提交失败");
      }

      form.reset();
      setState("success");
      setMessage("预约已提交，我们会尽快联系你确认时间。");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "预约提交失败，请稍后再试。");
    }
  }

  return (
    <section id="contact" className="container">
      <div className="booking">
        <div className="booking-panel">
          <span className="eyebrow">门店预约</span>
          <h2>把小家伙的洗护时间先锁住。</h2>
          <p>
            填好预约信息后，门店会根据宠物体型、毛量和当天档期做最终确认。首次到店建议预留 15 分钟基础评估。
          </p>
          <div className="contact-grid">
            {contactItems.map((item) => (
              <div className="contact-item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="form-head">
            <span>预约表单</span>
            <strong>1 分钟填写</strong>
          </div>

          <div className="field-grid">
            <label className="field">
              <span>联系人</span>
              <input name="customerName" type="text" placeholder="例如：王女士" required />
            </label>
            <label className="field">
              <span>联系电话</span>
              <input name="phone" type="tel" placeholder="用于确认预约" required />
            </label>
          </div>

          <label className="field">
            <span>邮箱</span>
            <input name="email" type="email" placeholder="可选，用于接收预约回执" />
          </label>

          <div className="field-grid">
            <label className="field">
              <span>预约日期</span>
              <input name="appointmentDate" type="date" min={minDate} required />
            </label>
            <label className="field">
              <span>到店时间</span>
              <select name="appointmentTime" required defaultValue="">
                <option value="" disabled>
                  选择时间
                </option>
                {timeOptions.map((time) => (
                  <option value={time} key={time}>
                    {time}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="field-grid">
            <label className="field">
              <span>服务项目</span>
              <select name="serviceType" required defaultValue="">
                <option value="" disabled>
                  选择服务
                </option>
                {serviceOptions.map((service) => (
                  <option value={service} key={service}>
                    {service}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>宠物昵称</span>
              <input name="petName" type="text" placeholder="例如：奶盖" />
            </label>
          </div>

          <label className="field">
            <span>备注</span>
            <textarea
              name="notes"
              rows={4}
              placeholder="可以写宠物品种、体重、皮肤敏感、是否怕吹风等信息"
            />
          </label>

          <button className="submit-button" type="submit" disabled={state === "submitting"}>
            {state === "submitting" ? "提交中..." : "提交预约"}
          </button>

          {message ? <p className={`form-message ${state}`}>{message}</p> : null}
        </form>
      </div>
    </section>
  );
}
