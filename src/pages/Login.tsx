import React, { FC, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Typography, Space, Form, Input, Button, Checkbox } from 'antd'
import { UserAddOutlined } from "@ant-design/icons"
import { useTitle } from 'ahooks'
import { Link } from "react-router-dom"
import { REGISTER_PATHNAME } from "../router"
import styles from "./Login.module.scss"

const { Title } = Typography

const USERNAME_KEY = "username"
const PASSWORD_KEY = "password"

function rememberUser( username: string, password: string ) { 
  localStorage.setItem(USERNAME_KEY, username)
  localStorage.setItem(PASSWORD_KEY, password)
}

function deleteUserFromStorage() {
  localStorage.removeItem(USERNAME_KEY)
  localStorage.removeItem(PASSWORD_KEY)
}

function getUserInfoFromStorage() { 
  const username = localStorage.getItem(USERNAME_KEY)
  const password = localStorage.getItem(PASSWORD_KEY)
  return { username, password }
}
const Login: FC = () => {
  useTitle("小慕问卷-登录")
  const [form] = Form.useForm()

  useEffect(() => { 
    const { username, password } = getUserInfoFromStorage()
    form.setFieldsValue({ username, password })
  }, [])

  const onFinish = (values: any) => { 
    const { username, password, remember} = values || {}

    if (remember) {  // 如果选中，记住用户名密码
      rememberUser(username, password)      
    } else { 
      deleteUserFromStorage()   
    }
  }

  return (
    <div className={styles.container}>
        <div >
        <Space>
          <Title level={2}><UserAddOutlined/></Title>
          <Title level={2}>用户登录</Title>
        </Space>
      </div>
      <div>
        <Form
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 16 }}
          initialValues={{ remember: true }} //默认
          onFinish={onFinish} 
          form={form}
        >
          <Form.Item
            label="用户名"
            name="username"
            rules={[
              { required: true, message: '请输入用户名' },
              { type: 'string', min: 5, max: 20, message: '长度在 5-20 之间' },
              { pattern: /^\w+$/, message: '只能是字母、数字、下划线' },
            ]}
          >
            <Input/>
          </Form.Item>
          <Form.Item
            label="密码"
            name="password" 
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password />
          </Form.Item>
          <Form.Item
            name="remember"
            valuePropName="checked"
            wrapperCol={{ offset: 6, span: 16 }}
          >
            <Checkbox>记住我</Checkbox>
          </Form.Item>
          <Form.Item
           wrapperCol={{ offset: 6, span: 16 }}
          >
            <Space>
              <Button type="primary" htmlType="submit">登录</Button>
              <Link to={REGISTER_PATHNAME}>注册新用户</Link>
            </Space>
          </Form.Item>
        </Form>
      </div>
    </div>
  )
}

export default Login