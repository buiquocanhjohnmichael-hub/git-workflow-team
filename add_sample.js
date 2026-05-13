const mongoose = require('mongoose');

// Kết nối MongoDB
mongoose.connect('mongodb://localhost:27017/fine_db')
  .then(() => console.log("✅ Kết nối Database thành công!"))
  .catch(err => console.log("❌ Lỗi kết nối DB: ", err));

// Định nghĩa Schema
const Device = mongoose.model('Device', {
    name: String,
    code: String,
    status: { type: String, default: 'Rảnh' }
});

// Thêm dữ liệu mẫu
async function addSampleDevices() {
    const devices = [
        { name: 'Laptop Dell', code: 'DELL001', status: 'Rảnh' },
        { name: 'iPhone 12', code: 'IPH001', status: 'Rảnh' },
        { name: 'Máy chiếu', code: 'PROJ001', status: 'Đang mượn' }
    ];

    try {
        await Device.insertMany(devices);
        console.log("✅ Đã thêm dữ liệu mẫu!");
    } catch (err) {
        console.log("❌ Lỗi thêm dữ liệu:", err);
    } finally {
        mongoose.connection.close();
    }
}

addSampleDevices();