import React, { FC } from "react"
import { useTitle } from 'ahooks'
import { Button, Result } from 'antd'
import { LIST_PATHNAME } from '../router'
import { useNavigate } from "react-router-dom"
const NotFound: FC = () => {
  const nav = useNavigate()
  useTitle('404 NotFound')
  return (
    <Result
      status="404"
      title="404"
      subTitle="Sorry, the page you visited does not exist."
      extra={<Button type="primary" onClick={() => nav(LIST_PATHNAME)}>返回首页</Button>}
    ></Result>
  )
}

export default NotFound