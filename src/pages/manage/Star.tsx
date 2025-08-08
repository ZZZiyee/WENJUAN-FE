import React, { FC, useEffect, useState } from "react"
import { useTitle } from 'ahooks'
import styles from './common.module.scss'
import { Typography, Empty } from 'antd'
import QuestionCard from '../../components/QuestionCard'
import ListSearch from '../../components/ListSearch'

const { Title } = Typography

const rawQuestionList = [
  { _id: 'q2', 
    title: '问卷2', 
    isPublished: true,
    isStar: true, 
    answerCount: 3, 
    createdAt: '3月11日 13:23',  
  },
   { _id: 'q4', 
    title: '问卷4', 
    isPublished: true,
    isStar: true, 
    answerCount: 2, 
    createdAt: '3月13日 13:23',  
  },
]
const Star: FC = () => {
  useTitle('小慕问卷-星标问卷')

  const [questionList, setQuestionList] = useState(rawQuestionList)

  return (
    <>
      <div className={styles.header}>
        <div className={styles.left}>
          <Title level = {3}>我的问卷</Title>
        </div>
        <div className={styles.right}>
          <ListSearch />
        </div>
      </div>
      <div className={styles.content}>
        {questionList.length === 0 && <Empty description="暂无数据" />}
        {questionList.length > 0 &&
          questionList.map(q => {
            const { _id } = q
            return <QuestionCard key={_id} {...q} />
          })}
      </div>
      <div className={styles.footer}>分页</div>
    </>
  )
}

export default Star