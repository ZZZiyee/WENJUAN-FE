import React, { FC, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button,  Typography } from 'antd'
import { LIST_PATHNAME } from '../router'
import Styles from './Home.module.scss'

import axios from 'axios'


const { Title, Paragraph } = Typography
const Home: FC = () => {
  const nav = useNavigate()

  // function clickHandler() {
  //   // nav("/login?b=20")
  //   nav({
  //     pathname: "/login",
  //     search: "b=21",
  //   })
  // }

  useEffect(() => {
    // fetch('/api/test')
    // .then(res => res.json())
    // .then(data => console.log('fetch data', data))
    axios.get('/api/test')
    .then(res => console.log('axios data', res.data))
  })

  return (
    <div className={Styles.container}>
      <div className={Styles.info}>
        <Title>问卷调查 | 在线投票</Title>
        <Paragraph>
          Create your surveys, surveys for your business, surveys for your website.
        </Paragraph>
        <div>
          <Button type="primary" onClick={() => nav(LIST_PATHNAME)}>开始使用</Button>
        </div>
      </div>
    </div>
  )
}

export default Home