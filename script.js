let isClockedIn = false;

// ضع مفتاحك هنا (للتجربة الشخصية فقط)
const OPENAI_KEY = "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";

// تسجيل الدخول
function login() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const role = document.getElementById('role').value;

  if(username === '' || password === '') {
    alert('الرجاء إدخال اسم المستخدم وكلمة المرور');
    return;
  }

  if(role === 'employee') {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('employeeDashboard').style.display = 'flex';
    startCamera();
  } else {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'flex';
  }
}

// تشغيل كاميرا الموظف
function startCamera() {
  const video = document.getElementById('video');
  if(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => { video.srcObject = stream; })
      .catch(err => { alert("لا يمكن الوصول للكاميرا"); });
  }
}

// التقاط صورة
function takePhoto() {
  const canvas = document.getElementById('canvas');
  const video = document.getElementById('video');
  canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
  alert("تم التقاط الصورة!");

  // تحويل الصورة إلى Base64
  const imageData = canvas.toDataURL('image/png');

  // إرسال الصورة للـ ChatGPT API مباشرة (للتجربة الشخصية فقط)
  checkEmployeeFace(imageData);
}

// إرسال الصورة إلى ChatGPT API
async function checkEmployeeFace(imageData) {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-5",
        messages: [
          { role: "user", content: "تحقق من صورة الموظف: " + imageData }
        ]
      })
    });

    const data = await response.json();
    alert("نتيجة التحقق: " + data.choices[0].message.content);
  } catch (error) {
    alert("حدث خطأ أثناء التحقق من الصورة");
    console.error(error);
  }
}

// تسجيل حضور الموظف
function clockIn() {
  if(!isClockedIn) {
    isClockedIn = true;
    alert("تم تسجيل حضورك");
    // لاحقًا يمكن إرسال بيانات الحضور إلى API
  } else {
    alert("لقد سجلت حضورك مسبقًا");
  }
}

// تسجيل خروج الموظف
function clockOut() {
  if(isClockedIn) {
    isClockedIn = false;
    alert("تم تسجيل خروجك");
    // لاحقًا يمكن إرسال بيانات الخروج إلى API
  } else {
    alert("لم تسجل حضورك بعد");
  }
}