import React, { useState } from 'react';
import {
  Drawer,
  Form,
  Input,
  Button,
  Space,
  Radio,
  message,
} from 'antd';
import { SaveOutlined } from '@ant-design/icons';
import { createTeacherPosition } from '../services/api';

const CreatePositionDrawer = ({ open, onClose, onSuccess }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      await createTeacherPosition({
        ...values,
        isActive: values.isActive === 'active',
      });

      message.success('Tạo vị trí công tác thành công!');
      form.resetFields();
      onSuccess?.();
    } catch (err) {
      if (err?.response?.data?.message) {
        message.error(err.response.data.message);
      } else if (!err?.errorFields) {
        message.error('Tạo vị trí công tác thất bại!');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    form.resetFields();
    onClose?.();
  };

  return (
    <Drawer
      title="Vị trí công tác"
      width={420}
      open={open}
      onClose={handleClose}
      footer={
        <div style={{ textAlign: 'right' }}>
          <Space>
            <Button onClick={handleClose}>Hủy</Button>
            <Button
              type="primary"
              loading={loading}
              onClick={handleSubmit}
              icon={<SaveOutlined />}
            >
              Lưu
            </Button>
          </Space>
        </div>
      }
    >
      <Form form={form} layout="vertical" size="middle">
        <Form.Item
          name="code"
          label="Mã"
          rules={[{ required: true, message: 'Nhập mã vị trí công tác' }]}
        >
          <Input placeholder="VD: TT, GV, HT..." style={{ textTransform: 'uppercase' }} />
        </Form.Item>

        <Form.Item
          name="name"
          label="Tên"
          rules={[{ required: true, message: 'Nhập tên vị trí công tác' }]}
        >
          <Input placeholder="VD: Giáo viên bộ môn, Trưởng bộ môn..." />
        </Form.Item>

        <Form.Item
          name="des"
          label="Mô tả"
          rules={[{ required: true, message: 'Nhập mô tả' }]}
        >
          <Input.TextArea rows={4} placeholder="Mô tả vai trò và nhiệm vụ..." />
        </Form.Item>

        <Form.Item
          name="isActive"
          label="Trạng thái"
          initialValue="active"
          rules={[{ required: true }]}
        >
          <Radio.Group>
            <Radio.Button value="active">Hoạt động</Radio.Button>
            <Radio.Button value="inactive">Ngừng</Radio.Button>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default CreatePositionDrawer;