import React from 'react'

function ModalLoading({message, subMessage}) {
      return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-white rounded-lg p-8 max-w-sm w-full mx-4 shadow-xl">
                        <div className="text-center">
                              <div className="relative">
                                    {/* スピナー */}
                                    <div className="w-16 h-16 border-4 border-gray-200 border-t-primary rounded-full animate-spin mx-auto"></div>
                                    {/* ロゴやアイコン（中央） */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                          <i className="fas fa-cog text-primary text-lg"></i>
                                    </div>
                              </div>
                              <p className="mt-4 text-gray-600 font-medium">{message}</p>
                              <p className="mt-1 text-sm text-gray-400">{subMessage}</p>
                        </div>
                  </div>
            </div>
      );
}

export default ModalLoading