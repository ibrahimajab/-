<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>نظام صيانة الجوالات</title>
<style>
body{
font-family:Arial,sans-serif;
background:#f1f5f9;
margin:0;
padding:20px;
}
.container{
max-width:1200px;
margin:auto;
}
.header{
background:white;
padding:25px;
border-radius:20px;
box-shadow:0 4px 10px rgba(0,0,0,0.1);
margin-bottom:20px;
}
.grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
gap:20px;
}
.card{
background:white;
padding:20px;
border-radius:20px;
box-shadow:0 4px 10px rgba(0,0,0,0.08);
}
h1{
margin:0;
}
.small{
color:gray;
font-size:14px;
}
.value{
font-size:32px;
font-weight:bold;
margin-top:15px;
}
</style>
</head>
<body>
<div class="container">
<div class="header">
<h1>نظام صيانة الجوالات</h1>
<p class="small">Mobile Repair Dashboard</p>
</div>

<div class="grid">
<div class="card">
<div class="small">إجمالي الطلبات</div>
<div class="value">125</div>
</div>

<div class="card">
<div class="small">قيد الصيانة</div>
<div class="value">18</div>
</div>

<div class="card">
<div class="small">تم التسليم</div>
<div class="value">96</div>
</div>

<div class="card">
<div class="small">الإيرادات</div>
<div class="value">24,500 SAR</div>
</div>
</div>
</div>
</body>
</html>
