import React, { useInsertionEffect } from 'react'
import { useInflowActionContext } from '../../../context/InflowActionContext'

function SearchTagModal() {
      const {tagSearchQuery, setTagSearchQuery} = useInflowActionContext()
      return (
            <div className="relative">
                  <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input type="text" placeholder="タグを検索..." value={tagSearchQuery} onChange={(e) => setTagSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"/>
                  {tagSearchQuery && (
                        <button type="button"onClick={() => setTagSearchQuery('')} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                              <i className="fas fa-times"></i>
                        </button>
                  )}
            </div>
      )
}

export default SearchTagModal