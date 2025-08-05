// 1. ページ全体のローディング（初期読み込み用）
export function PageLoading() {
      return (
            <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
                  <div className="text-center">
                        <div className="relative">
                              {/* スピナー */}
                              <div className="w-16 h-16 border-4 border-gray-200 border-t-primary rounded-full animate-spin mx-auto"></div>
                              {/* ロゴやアイコン（中央） */}
                              <div className="absolute inset-0 flex items-center justify-center">
                                    <i className="fas fa-cog text-primary text-lg"></i>
                              </div>
                        </div>
                        <p className="mt-4 text-gray-600 font-medium">読み込み中...</p>
                        <p className="mt-1 text-sm text-gray-400">しばらくお待ちください</p>
                  </div>
            </div>
      )
}


export default PageLoading