const Teacher = require('../models/TeacherModel');
const User = require('../models/UserModel');
const TeacherPosition = require('../models/TeacherpositionModel');
const { generateUniqueTeacherCode } = require('../middleware/generateCode');

const getTeachers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Không lọc isDeleted để lấy toàn bộ data thật từ MongoDB
    const total = await Teacher.countDocuments({});

    const teachers = await Teacher.find({})
      .skip(skip)
      .limit(limit)
      .populate({
        path: 'userId',
        select: 'name email phoneNumber address role isDeleted',
      })
      .populate({
        // Data thật dùng teacherPositionsId (không phải teacherPositions)
        path: 'teacherPositionsId',
        select: 'name code des isActive',
      })
      .lean();

    const data = teachers
      .filter((t) => t.userId !== null)
      .map((t) => ({
        _id: t._id,
        code: t.code,
        name: t.userId?.name,
        email: t.userId?.email,
        phoneNumber: t.userId?.phoneNumber,
        address: t.userId?.address,
        isActive: t.isActive,
        isDeleted: t.isDeleted,
        startDate: t.startDate,
        endDate: t.endDate,
        teacherPositions: t.teacherPositionsId || [],
        degrees: t.degrees || [],
      }));

    res.json({
      success: true,
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('getTeachers error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
  }
};

const createTeacher = async (req, res) => {
  try {
    const {
      name,
      email,
      phoneNumber,
      address,
      identity,
      dob,
      isActive = true,
      startDate,
      endDate,
      teacherPositions = [],
      degrees = [],
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({ success: false, message: 'Tên và email là bắt buộc.' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email đã tồn tại.' });
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      phoneNumber,
      address,
      identity,
      dob,
      role: 'TEACHER',
    });

    const code = await generateUniqueTeacherCode();

    const teacher = await Teacher.create({
      userId: user._id,
      isActive,
      isDeleted: false,
      code,
      startDate,
      endDate,
      teacherPositionsId: teacherPositions,
      degrees,
    });

    const populated = await Teacher.findById(teacher._id)
      .populate('userId', 'name email phoneNumber address role')
      .populate('teacherPositionsId', 'name code des isActive');

    res.status(201).json({
      success: true,
      message: 'Tạo giáo viên thành công.',
      data: populated,
    });
  } catch (error) {
    console.error('createTeacher error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
  }
};

module.exports = { getTeachers, createTeacher };