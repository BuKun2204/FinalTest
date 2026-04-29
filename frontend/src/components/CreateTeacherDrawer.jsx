import React, { useEffect, useState } from 'react';
import {
  Drawer,
  Form,
  Input,
  DatePicker,
  Select,
  Button,
  Space,
  Table,
  Switch,
  message,
  Typography,
  Divider,
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { createTeacher, getTeacherPositions } from '../services/api';

const { Title } = Typography;

const DEGREE_TYPES = ['Cử nhân', 'Thạc sĩ', 'Tiến sĩ', 'Kỹ sư', 'Cao đẳng', 'Trung cấp'];

const CreateTeacherDrawer = ({ open, onClose, onSuccess }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [positions, setPositions] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [newDegree, setNewDegree] = useState({
    type: 'Cử nhân',
    school: '',
    major: '',
    year: '',
    isGraduated: true,
  });

  useEffect(() => {
    if (open) {
      getTeacherPositions()
        .then((res) => setPositions(res.data.data))
        .catch(() => message.error('Không thể tải vị trí công tác'));
    }
  }, [open]);

  const handleAddDegree = () => {
    if (!newDegree.school || !newDegree.major) {
      message.warning('Vui lòng nhập trường và chuyên ngành');
      return;
    }
    setDegrees((prev) => [...prev, { ...newDegree, key: Date.now() }]);
    setNewDegree({ type: 'Cử nhân', school: '', major: '', year: '', isGraduated: true });
  };

  const handleRemoveDegree = (key) => {
    setDegrees((prev) => prev.filter((d) => d.key !== key));
  };

  const degreeColumns = [
    { title: 'Bằng', dataIndex: 'type', key: 'type', width: 90 },
    { title: 'Trường', dataIndex: 'school', key: 'school' },
    { title: 'Chuyên ngành', dataIndex: 'major', key: 'major' },
    { title: 'Năm TN', dataIndex: 'year', key: 'year', width: 80 },
    {
      title: 'Tốt nghiệp',
      dataIndex: 'isGraduated',
      key: 'isGraduated',
      width: 90,
      render: (v) => (v ? '✅' : '❌'),
    },
    {
      title: '',
      key: 'del',
      width: 50,
      render: (_, record) => (
        <Button
          danger
          size="small"
          icon={<DeleteOutlined />}
          onClick={() => handleRemoveDegree(record.key)}
        />
      ),
    },
  ];

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const payload = {
        ...values,
        dob: values.dob?.toISOString(),
        startDate: values.startDate?.toISOString(),
        endDate: values.endDate?.toISOString(),
        degrees: degrees.map(({ key, ...d }) => d),
      };

      await createTeacher(payload);
      message.success('Tạo giáo viên thành công!');
      form.resetFields();
      setDegrees([]);
      onSuccess?.();
    } catch (err) {
      if (err?.response?.data?.message) {
        message.error(err.response.data.message);
      } else if (!err?.errorFields) {
        message.error('Tạo giáo viên thất bại!');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    form.resetFields();
    setDegrees([]);
    onClose?.();
  };

  return (
    <Drawer
      title="Tạo thông tin giáo viên"
      width={700}
      open={open}
      onClose={handleClose}
      footer={
        <div style={{ textAlign: 'right' }}>
          <Space>
            <Button onClick={handleClose}>Hủy</Button>
            <Button type="primary" loading={loading} onClick={handleSubmit} icon={<PlusOutlined />}>
              Lưu
            </Button>
          </Space>
        </div>
      }
    >
      <Form form={form} layout="vertical" size="middle">
        {/* Thông tin cá nhân */}
        <Title level={5} style={{ marginTop: 0 }}>Thông tin cá nhân</Title>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
          <Form.Item name="name" label="Họ và tên" rules={[{ required: true, message: 'Nhập họ tên' }]}>
            <Input placeholder="Vd: Nguyễn Văn A" />
          </Form.Item>

          <Form.Item
            name="dob"
            label="Ngày sinh"
          >
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" placeholder="Chọn ngày sinh" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Nhập email' },
              { type: 'email', message: 'Email không hợp lệ' },
            ]}
          >
            <Input placeholder="email@example.com" />
          </Form.Item>

          <Form.Item name="phoneNumber" label="Số điện thoại">
            <Input placeholder="0912345678" />
          </Form.Item>

          <Form.Item name="identity" label="Số CCCD">
            <Input placeholder="Nhập số CCCD/CMND" />
          </Form.Item>

          <Form.Item name="address" label="Địa chỉ">
            <Input placeholder="Địa chỉ cư trú" />
          </Form.Item>
        </div>

        <Divider />

        {/* Thông tin công tác */}
        <Title level={5}>Thông tin công tác</Title>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
          <Form.Item name="startDate" label="Ngày bắt đầu công tác">
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>

          <Form.Item name="endDate" label="Ngày kết thúc công tác">
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
        </div>

        <Form.Item name="isActive" label="Trạng thái" valuePropName="checked" initialValue={true}>
          <Switch checkedChildren="Đang hoạt động" unCheckedChildren="Nghỉ" />
        </Form.Item>

        <Form.Item name="teacherPositions" label="Vị trí công tác">
          <Select
            mode="multiple"
            placeholder="Chọn vị trí công tác"
            options={positions.map((p) => ({ label: `${p.name} (${p.code})`, value: p._id }))}
            filterOption={(input, option) =>
              option.label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </Form.Item>

        <Divider />

        {/* Học vị */}
        <Title level={5}>Học vị</Title>

        {/* Add degree row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1.5fr 0.7fr 0.7fr auto', gap: 8, alignItems: 'flex-end', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 12, marginBottom: 4 }}>Bằng</div>
            <Select
              value={newDegree.type}
              onChange={(v) => setNewDegree((p) => ({ ...p, type: v }))}
              options={DEGREE_TYPES.map((t) => ({ label: t, value: t }))}
              style={{ width: '100%' }}
              size="small"
            />
          </div>
          <div>
            <div style={{ fontSize: 12, marginBottom: 4 }}>Trường</div>
            <Input
              size="small"
              value={newDegree.school}
              onChange={(e) => setNewDegree((p) => ({ ...p, school: e.target.value }))}
              placeholder="Tên trường"
            />
          </div>
          <div>
            <div style={{ fontSize: 12, marginBottom: 4 }}>Chuyên ngành</div>
            <Input
              size="small"
              value={newDegree.major}
              onChange={(e) => setNewDegree((p) => ({ ...p, major: e.target.value }))}
              placeholder="Chuyên ngành"
            />
          </div>
          <div>
            <div style={{ fontSize: 12, marginBottom: 4 }}>Năm TN</div>
            <Input
              size="small"
              type="number"
              value={newDegree.year}
              onChange={(e) => setNewDegree((p) => ({ ...p, year: parseInt(e.target.value) || '' }))}
              placeholder="2020"
            />
          </div>
          <div>
            <div style={{ fontSize: 12, marginBottom: 4 }}>Đã TN</div>
            <Switch
              size="small"
              checked={newDegree.isGraduated}
              onChange={(v) => setNewDegree((p) => ({ ...p, isGraduated: v }))}
            />
          </div>
          <Button size="small" type="dashed" icon={<PlusOutlined />} onClick={handleAddDegree}>
            Thêm
          </Button>
        </div>

        <Table
          rowKey="key"
          columns={degreeColumns}
          dataSource={degrees}
          size="small"
          pagination={false}
          locale={{ emptyText: 'Trống' }}
        />
      </Form>
    </Drawer>
  );
};

export default CreateTeacherDrawer;