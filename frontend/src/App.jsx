import React, { useState } from 'react';
import { Layout, Menu, Typography, ConfigProvider } from 'antd';
import { TeamOutlined, ApartmentOutlined } from '@ant-design/icons';
import TeacherList from './pages/TeacherList';
import TeacherPositionList from './pages/TeacherPositionList';
import viVN from 'antd/locale/vi_VN';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
dayjs.locale('vi');

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const menuItems = [
  {
    key: 'teachers',
    icon: <TeamOutlined />,
    label: 'Giáo viên',
  },
  {
    key: 'positions',
    icon: <ApartmentOutlined />,
    label: 'Vị trí công tác',
  },
];

function App() {
  const [selectedKey, setSelectedKey] = useState('teachers');

  return (
    <ConfigProvider locale={viVN}>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider
          theme="dark"
          collapsible
          style={{ boxShadow: '2px 0 8px rgba(0,0,0,0.15)' }}
        >
          <div
            style={{
              height: 64,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 16px',
            }}
          >
            <Title level={5} style={{ color: '#fff', margin: 0, textAlign: 'center' }}>
              Quản lý Giáo viên
            </Title>
          </div>
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[selectedKey]}
            items={menuItems}
            onClick={({ key }) => setSelectedKey(key)}
          />
        </Sider>

        <Layout>
          <Header
            style={{
              background: '#fff',
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
            }}
          >
            <Title level={4} style={{ margin: 0, color: '#1677ff' }}>
              {selectedKey === 'teachers' ? 'Danh sách Giáo viên' : 'Vị trí Công tác'}
            </Title>
          </Header>

          <Content style={{ margin: 24, padding: 24, background: '#fff', borderRadius: 8 }}>
            {selectedKey === 'teachers' ? <TeacherList /> : <TeacherPositionList />}
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}

export default App;