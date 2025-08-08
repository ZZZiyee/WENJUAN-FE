import React, { FC , useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom'
import { Input } from 'antd'
import { LIST_SEARCH_PARAM_KEY } from '../constant'

const { Search } = Input
const ListSearch: FC = () => {
  const nav =  useNavigate()
  const { pathname } = useLocation()

  const [ value, setValue ] = useState('')
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value)
  }

  //获取 url 参数，并设置到 input value
  const [SearchParams] = useSearchParams()
  useEffect(() => { 
    const curVal = SearchParams.get(LIST_SEARCH_PARAM_KEY) || ''
    setValue(curVal)
    //每当 searchParams 发生变化时，都会执行这个函数
  }, [SearchParams])

  function handleSearch( value: string) {
    // 跳转到当前页面，并设置 url 参数
    nav({
      pathname,
      search: `${LIST_SEARCH_PARAM_KEY}=${value}`
    })
  }

  return (
    <Search
      allowClear
      placeholder="输入关键字"
      value={value}
      onSearch={handleSearch}
      onChange={handleChange}
      style={{ width: '210px' }}
    />
  )
}

export default ListSearch