import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";


import student from "../assets/stdempimg-0000.jpg";

export default function Home() {
     const photo = student;
  return (
    <div className="container d-flex flex-column align-items-center justify-content-center vh-100 text-center">
      <div className="card shadow p-4" style={{ maxWidth: "450px", borderRadius: "16px" }}>
        <img
          src={photo}
          alt="student"
        />
        <h3 className="mb-2">ชื่อ-สกุล: นายธีระวัฒน์ ซู่</h3>
        <p className="mb-1">รหัสนักศึกษา: 67177222</p>
        <p className="mb-1">ชั้นปีที่ 2 | สาขาเทคโนโลยีสารสนเทศ</p>
        <p className="mb-3">คณะวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์  มหาวิทยาลัยศรีปทุม</p>

        <p className="text-muted">
          สวัสดีครับ ผมเป็นนักศึกษาที่สนใจด้านการพัฒนาเว็บและแอปพลิเคชัน
          ชอบเรียนรู้เทคโนโลยีใหม่ๆ
        </p>
      </div>
    </div>
  );
}



