import React, { useEffect, useState, useCallback } from 'react';
import {
  Table,
  Tag,
  Space,
  Button,
  Typography,
  Tooltip,
  message,
  Spin,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { getTeachers } from '../services/api';
import CreateTeacherDrawer from '../components/CreateTeacherDrawer';

const { Title } = Typography;

const TeacherList = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const fetchTeachers = useCallback(async (page = 1, limit = 10) => {
    setLoading(true);
    try {
      const res = await getTeachers(page, limit);
      setTeachers(res.data.data);
      setPagination((prev) => ({
        ...prev,
        current: page,
        pageSize: limit,
        total: res.data.pagination.total,
      }));
    } catch (err) {
      message.error('Không thể tải danh sách giáo viên!');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeachers(1, 10);
  }, [fetchTeachers]);

  const handleTableChange = (pag) => {
    fetchTeachers(pag.current, pag.pageSize);
  };

  const columns = [
    {
      title: 'Mã GV',
      dataIndex: 'code',
      key: 'code',
      width: 130,
      render: (code) => <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{code}</span>,
    },
    {
      title: 'Giáo viên',
      key: 'info',
      render: (_, record) => (
        <div>
          <div style={{ fontWeight: 600 }}>{record.name}</div>
          <div style={{ fontSize: 12, color: '#888' }}>{record.email}</div>
          {record.degrees?.length > 0 && (
            <div style={{ fontSize: 12, color: '#aaa' }}>
              {record.degrees.map((d, i) => (
                <span key={i}>
                  {d.type} - {d.school}
                  {i < record.degrees.length - 1 ? ' | ' : ''}
                </span>
              ))}
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phoneNumber',
      key: 'phoneNumber',
      width: 130,
    },
    {
      title: 'VT Công tác',
      key: 'teacherPositions',
      render: (_, record) => (
        <Space wrap size={4}>
          {record.teacherPositions?.map((pos) => (
            <Tag key={pos._id} color="blue">
              {pos.name}
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: 'Trạng thái',
      key: 'isActive',
      width: 110,
      render: (_, record) => (
        <Tag color={record.isActive ? 'success' : 'error'}>
          {record.isActive ? 'Đang làm' : 'Nghỉ'}
        </Tag>
      ),
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      key: 'address',
      ellipsis: true,
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 100,
      render: () => (
        <Space>
          <Tooltip title="Chỉnh sửa">
            <Button size="small" icon={<EditOutlined />} />
          </Tooltip>
          <Tooltip title="Xóa">
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>Danh sách Giáo viên</Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setDrawerOpen(true)}
        >
          Thêm GV
        </Button>
      </div>

      <Spin spinning={loading}>
        <Table
          rowKey="_id"
          columns={columns}
          dataSource={teachers}
          pagination={{
            current: pagination.current,
            pageSize: pagination.pageSize,
            total: pagination.total,
            showTotal: (total) => `Tổng ${total} giáo viên`,
            showSizeChanger: true,
            pageSizeOptions: ['5', '10', '20', '50'],
          }}
          onChange={handleTableChange}
          size="small"
          bordered
          scroll={{ x: 900 }}
        />
      </Spin>

      <CreateTeacherDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSuccess={() => {
          setDrawerOpen(false);
          fetchTeachers(pagination.current, pagination.pageSize);
        }}
      />
    </div>
  );
};

export default TeacherList;