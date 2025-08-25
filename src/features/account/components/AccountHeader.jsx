import React from 'react'

function AccountHeader() {
      return (
            <div className="bg-white border-b border-gray-200">
                  <div className="px-6 py-4">
                        <div className="flex items-center justify-between">
                              <div>
                                    <h1 className="text-2xl font-semibold text-gray-900 text-left">アカウント管理</h1>
                                    <p className="mt-2 text-gray-600">顧客コード生成とLIFFアプリケーションの設定を管理します</p>
                              </div>
                        </div>
                  </div>
            </div>
      )
}

export default AccountHeader