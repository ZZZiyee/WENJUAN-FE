import React, { FC } from 'react'
import { Button,  Space, Divider, Tag, Popconfirm, message, Modal } from 'antd'
import { EditOutlined, LineChartOutlined, StarOutlined, DeleteOutlined, CopyOutlined} from '@ant-design/icons'
import { useNavigate, Link } from 'react-router-dom'
import { ExclamationCircleOutlined } from '@ant-design/icons'
import {QUESTION_EDIT_PATHNAME, QUESTION_STAT_PATHNAME}  from '../router'
import styles from './QuestionCard.module.scss'

const { confirm } = Modal

type PropsType = {
  _id: string
  title: string
  isPublished: boolean
  isStar: boolean
  answerCount: number
  createdAt: string
}
const QuestionCard: FC<PropsType> = (props: PropsType) => {
  const nav = useNavigate()
  const { _id, title, isPublished, isStar, answerCount, createdAt } = props

  function duplicate() {
    message.success('复制成功')
  }
  function del(){
    confirm({
      title: '您确定要删除吗?',
      icon: <ExclamationCircleOutlined />,
      onOk: () => message.success('删除成功')
    })
  }

  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <div className={styles.left}>
          <Link to={isPublished ? QUESTION_STAT_PATHNAME : QUESTION_EDIT_PATHNAME}>
            <Space>
              {isStar && <StarOutlined style={{ color: 'orange' }} />}
              {title}
            </Space>
          </Link>
        </div>
        <div className={styles.right}>
          <Space> 
            {isPublished ? <Tag color="processing">已发布</Tag> : <Tag>未发布</Tag>}
            <span>答卷：{answerCount}</span>
            <span>{createdAt}</span>
          </Space>
        </div>
      </div>
      <Divider style={{ margin:'12px 0'}}/>
      <div className={styles['button-container']}>
        <div className={styles.left}>
          <Space>
            <Button 
              icon={<EditOutlined/>} 
              type="text" 
              size="small" 
              onClick={() => nav(QUESTION_EDIT_PATHNAME)}
            >
              编辑问卷
            </Button>
            <Button 
              icon={<LineChartOutlined/>} 
              type="text" 
              size="small" 
              onClick={() => nav(QUESTION_STAT_PATHNAME)}
              disabled={!isPublished}
            >
              数据统计
            </Button>
          </Space>
        </div>
        <div className={styles.right}>
          <Button 
            icon={<StarOutlined/>} 
            type="text" 
            size="small"
          >
            {isStar ? '取消标星' : '标星'}
          </Button>
          <Popconfirm
            title="确定要复制吗？"
            okText="确定"
            cancelText="取消"
            onConfirm={duplicate}
          >
            <Button 
              icon={<CopyOutlined/>} 
              type="text" 
              size="small"
            >
              复制
            </Button>
          </Popconfirm>
          <Button 
            icon={<DeleteOutlined/>} 
            type="text" 
            size="small"
            onClick={del}
          >
          删除
          </Button>
        </div>
      </div>
    </div>
  )
}

export default QuestionCard