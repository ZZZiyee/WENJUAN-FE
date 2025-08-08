import React, { FC } from "react"
import { Typography, Space } from 'antd'
import { FormOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { HOME_PATHNAME } from '../router'
import styles from './Logo.module.scss'
const { Title } = Typography

const logo: FC = () => {
  return (
    <div className={styles.container}>
      <Link to={HOME_PATHNAME}>
        <Space>
          <Title>
            <FormOutlined />
          </Title>
          <Title>小慕问卷</Title>
        </Space>
      </Link>
      
    </div>
  )
}

export default logo