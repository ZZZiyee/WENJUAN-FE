import React, { FC } from "react"
import { Outlet } from "react-router-dom"
import { Layout } from 'antd'
import Logo from "../components/Loge"
import Styles from './MainLayout.module.scss'
import  UserInfo  from '../components/UserInfo'

const { Header, Content, Footer } = Layout

const MainLayout: FC = () => {
  return (
    <Layout>
      <Header className={Styles.header}>
        <div className={Styles.left}>
          <Logo/>
        </div>
        <div className={Styles.right}>
          <UserInfo/>
        </div>
      </Header>
      <Content className={Styles.main}>
        <Outlet/>
      </Content>
      <Footer className={Styles.footer}>小慕问卷 &copy; 2025 - present. Created by Ziye </Footer>
    </Layout>
  )
}

export default MainLayout