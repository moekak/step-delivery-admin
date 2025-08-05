import React, { useEffect, useState } from 'react'
import { useTagCommonContext } from '../context/TagCommonContext'
import { Skeleton } from '@mui/material'

function TagSearch({isPending}) {
      const [searchQuery, setSearchQuery] = useState('') //タグ検索
      const [sortBy, setSortBy] = useState(null)
      const {setTags} = useTagCommonContext()
      const {originalTags, isTagEditSuccess, isTagDeleteSuccess, isTagFolderDeleteSuccess, isTagCreateSuccess, setIsSearching,isSearching} = useTagCommonContext()

      useEffect(()=>{
            setSortBy("createdAt")
      },[isTagEditSuccess, isTagDeleteSuccess, isTagFolderDeleteSuccess, isTagCreateSuccess])

      const filterTags = () =>{
            let filtered = originalTags

            if(searchQuery !== ""){
                  setIsSearching(true)
                  filtered =  Object.entries(originalTags).reduce((acc, [key, tags])=>{
                        acc[key] = tags.filter(tag => tag.tag_name.toLowerCase().includes(searchQuery.toLowerCase()))
                        return acc
                  }, {})
            }

            if(sortBy === "createdAt"){
                  filtered = Object.entries(originalTags).reduce((acc, [key, tags])=>{
                        acc[key] = [...tags].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
                        return acc
                  },{})
            }

            if(sortBy === "users"){
                  filtered = Object.entries(originalTags).reduce((acc, [key, tags])=>{
                        acc[key] = [...tags].sort((a, b) => new Date(b.tag_user.length) - new Date(a.tag_user.length))
                        return acc
                  },{})
            }

            if(sortBy === "name"){
                  filtered = Object.entries(originalTags).reduce((acc, [key, tags])=>{
                        acc[key] = [...tags].sort((a, b) => a.tag_name.localeCompare(b.tag_name))
                        return acc
                  },{})
            }

            if(sortBy === "access"){
                  filtered = Object.entries(originalTags).reduce((acc, [key, tags])=>{
                        acc[key] = [...tags].sort((a, b) => b.chat_user_details.access_count - a.chat_user_details.access_count)
                        return acc
                  },{})
            }

            setTags(filtered)
      }

      useEffect(()=>{
            filterTags()
      },[searchQuery,sortBy])

      return (
            <div className="mb-6">
                  <div className="flex items-center gap-4">
                        {isPending ? (
                              <>
                                    <Skeleton variant="rectangular" width="100%" height={40} />
                              </>
                        ) : (
                              <>
                                    {/* 🔍 検索ボックス */}
                                    <div className="relative flex-grow">
                                          <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                          <input
                                                type="text"
                                                placeholder="タグを検索..."
                                                value={searchQuery}
                                                onChange={(e) => {
                                                      setSearchQuery(e.target.value)
                                                      setSortBy("")
                                                }}
                                                disabled={!isSearching && 
                                                      Object.entries(originalTags).reduce((acc, [folderName, data])=>{
                                                            if(data.length > 0) acc += data.length
                                                            return acc
                                                      },0) == 0} 
                                                className="w-full pl-10 pr-4 py-2 h-10 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
                                          />
                                    </div>

                                    {/* 🔽 並び替えセレクト */}
                                    <div className="min-w-[180px]">
                                          <select
                                                value={sortBy}
                                                onChange={(e) => setSortBy(e.target.value)}
                                                disabled={!isSearching && 
                                                      Object.entries(originalTags).reduce((acc, [folderName, data])=>{
                                                            if(data.length > 0) acc += data.length
                                                            return acc
                                                      },0) == 0} 
                                                className="w-full px-3 py-2 h-10 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-gray-700 bg-white"
                                          >
                                                <option value="createdAt">登録順</option>
                                                <option value="users">ユーザー数順</option>
                                                <option value="name">名前順</option>
                                          </select>
                                    </div>
                              </>
                        )}
                  </div>

            </div>
      )
}

export default TagSearch