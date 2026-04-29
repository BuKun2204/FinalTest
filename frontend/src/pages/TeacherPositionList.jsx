import React, { useEffect, useState, useCallback } from 'react';
import {
  Table,
  Tag,
  Button,
  Typography,
  message,
  Spin,
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { getTeacherPositions } from '../services/api';
import CreatePositionDrawer from '../components/CreatePositionDrawer';

const { Title } = Typography;

const TeacherPositionList = () => {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const fetchPositions = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getTeacherPositions();
      setPositions(res.data.data);
    } catch {
      message.error('Không thể tải danh sách vị trí công tác!');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPositions();
  }, [fetchPositions]);

  const columns = [
    {
      title: 'STT',
      key: 'index',
      width: 60,
      render: (_, __, i) => i + 1,
    },
    {
      title: 'Mã',
      dataIndex: 'code',
      key: 'code',
      width: 100,
      render: (code) => <Tag color="geekblue">{code}</Tag>,
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 120,
      render: (v) => <Tag color={v ? 'success' : 'error'}>{v ? 'Hoạt động' : 'Ngừng'}</Tag>,
    },
    {
      title: 'Mô tả',
      dataIndex: 'des',
      key: 'des',
      ellipsis: true,
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>Danh sách Vị trí Công tác</Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setDrawerOpen(true)}
        >
          Thêm vị trí
        </Button>
      </div>

      <Spin spinning={loading}>
        <Table
          rowKey="_id"
          columns={columns}
          dataSource={positions}
          pagination={{ pageSize: 10, showTotal: (t) => `Tổng ${t} vị trí` }}
          size="small"
          bordered
        />
      </Spin>

      <CreatePositionDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSuccess={() => {
          setDrawerOpen(false);
          fetchPositions();
        }}
      />
    </div>
  );
};

export default TeacherPositionList;