const TeacherPosition = require('../models/TeacherpositionModel');

const getTeacherPositions = async (req, res) => {
  try {
    const positions = await TeacherPosition.find({}).lean();

    res.json({
      success: true,
      data: positions,
    });
  } catch (error) {
    console.error('getTeacherPositions error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
  }
};

const createTeacherPosition = async (req, res) => {
  try {
    const { name, code, des, isActive = true } = req.body;

    if (!name || !code) {
      return res.status(400).json({ success: false, message: 'Tên và mã là bắt buộc.' });
    }

    // Check unique code
    const existing = await TeacherPosition.findOne({
      code: code.trim().toUpperCase(),
    });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Mã vị trí công tác đã tồn tại.' });
    }

    const position = await TeacherPosition.create({
      name: name.trim(),
      code: code.trim().toUpperCase(),
      des: des?.trim(),
      isActive,
    });

    res.status(201).json({
      success: true,
      message: 'Tạo vị trí công tác thành công.',
      data: position,
    });
  } catch (error) {
    console.error('createTeacherPosition error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
  }
};

module.exports = { getTeacherPositions, createTeacherPosition };