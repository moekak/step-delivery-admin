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


// // 2. コンテンツエリアのローディング（部分的な読み込み用）
// export function ContentLoading() {
//   return (
//     <div className="flex h-screen bg-gray-50">
//       {/* メニューのスケルトン */}
//       <div className="w-64 bg-white border-r border-gray-200">
//         <div className="p-4">
//           <div className="h-8 bg-gray-200 rounded animate-pulse mb-6"></div>
//           <div className="space-y-3">
//             {[...Array(6)].map((_, i) => (
//               <div key={i} className="flex items-center space-x-3">
//                 <div className="w-5 h-5 bg-gray-200 rounded animate-pulse"></div>
//                 <div className="h-4 bg-gray-200 rounded flex-1 animate-pulse"></div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* メインコンテンツのスケルトン */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* ヘッダーのスケルトン */}
//         <div className="bg-white border-b border-gray-200 p-6">
//           <div className="flex items-center justify-between">
//             <div className="h-8 w-32 bg-gray-200 rounded animate-pulse"></div>
//             <div className="h-10 w-28 bg-gray-200 rounded animate-pulse"></div>
//           </div>
//         </div>

//         {/* コンテンツエリアのスケルトン */}
//         <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
//           {/* 検索バーのスケルトン */}
//           <div className="h-10 w-full bg-white border border-gray-200 rounded-md mb-6 animate-pulse"></div>

//           {/* 統計カードのスケルトン */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//             {[...Array(3)].map((_, i) => (
//               <div key={i} className="bg-white p-6 rounded-lg border border-gray-200">
//                 <div className="flex items-center justify-between">
//                   <div className="flex-1">
//                     <div className="h-4 w-20 bg-gray-200 rounded animate-pulse mb-2"></div>
//                     <div className="h-8 w-16 bg-gray-200 rounded animate-pulse"></div>
//                   </div>
//                   <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* テーブルのスケルトン */}
//           <div className="bg-white rounded-lg border border-gray-200">
//             <div className="p-4 border-b border-gray-200">
//               <div className="h-6 w-24 bg-gray-200 rounded animate-pulse"></div>
//             </div>
//             <div className="divide-y divide-gray-200">
//               {[...Array(5)].map((_, i) => (
//                 <div key={i} className="p-4 flex items-center space-x-4">
//                   <div className="w-4 h-4 bg-gray-200 rounded-full animate-pulse"></div>
//                   <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
//                   <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
//                   <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
//                   <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
//                   <div className="ml-auto flex space-x-2">
//                     <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
//                     <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// // 3. ボタンローディング（アクション実行中）
// export function ButtonLoading({ children, isLoading, disabled, className, ...props }) {
//   return (
//     <button 
//       disabled={disabled || isLoading}
//       className={`inline-flex items-center justify-center ${className}`}
//       {...props}
//     >
//       {isLoading ? (
//         <>
//           <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//           処理中...
//         </>
//       ) : (
//         children
//       )}
//     </button>
//   )
// }

// // 4. インラインローディング（小さなローディング）
// export function InlineLoading({ text = "読み込み中..." }) {
//   return (
//     <div className="flex items-center justify-center py-8">
//       <div className="w-6 h-6 border-2 border-gray-300 border-t-primary rounded-full animate-spin mr-3"></div>
//       <span className="text-gray-600">{text}</span>
//     </div>
//   )
// }

// // 5. カードローディング（個別コンポーネント用）
// export function CardLoading({ count = 1 }) {
//   return (
//     <div className="space-y-4">
//       {[...Array(count)].map((_, i) => (
//         <div key={i} className="bg-white p-6 rounded-lg border border-gray-200">
//           <div className="flex items-start space-x-4">
//             <div className="w-12 h-12 bg-gray-200 rounded-lg animate-pulse"></div>
//             <div className="flex-1 space-y-2">
//               <div className="h-5 w-32 bg-gray-200 rounded animate-pulse"></div>
//               <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
//               <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse"></div>
//             </div>
//             <div className="flex space-x-2">
//               <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
//               <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   )
// }

// // 6. モーダルローディング（モーダル内での読み込み）
// export function ModalLoading({ message = "処理中..." }) {
//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//       <div className="bg-white rounded-lg p-8 max-w-sm w-full mx-4">
//         <div className="text-center">
//           <div className="w-12 h-12 border-4 border-gray-200 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-700 font-medium">{message}</p>
//           <p className="text-sm text-gray-500 mt-1">しばらくお待ちください</p>
//         </div>
//       </div>
//     </div>
//   )
// }

// // 使用例を含む統合コンポーネント
// export function LoadingExample() {
//   const [loading, setLoading] = React.useState(false)
//   const [pageLoading, setPageLoading] = React.useState(false)
  
//   return (
//     <div className="p-6 space-y-6">
//       <h2 className="text-2xl font-bold mb-4">ローディングUI サンプル</h2>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* ボタンローディング例 */}
//         <div className="space-y-3">
//           <h3 className="font-semibold">ボタンローディング</h3>
//           <ButtonLoading
//             isLoading={loading}
//             onClick={() => {
//               setLoading(true)
//               setTimeout(() => setLoading(false), 2000)
//             }}
//             className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300"
//           >
//             データを保存
//           </ButtonLoading>
//         </div>

//         {/* ページローディング例 */}
//         <div className="space-y-3">
//           <h3 className="font-semibold">ページローディング</h3>
//           <button
//             onClick={() => {
//               setPageLoading(true)
//               setTimeout(() => setPageLoading(false), 3000)
//             }}
//             className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
//           >
//             ページローディングを表示
//           </button>
//         </div>
//       </div>

//       {/* インラインローディング例 */}
//       <div>
//         <h3 className="font-semibold mb-3">インラインローディング</h3>
//         <div className="border border-gray-200 rounded-lg p-4">
//           <InlineLoading text="データを読み込んでいます..." />
//         </div>
//       </div>

//       {/* カードローディング例 */}
//       <div>
//         <h3 className="font-semibold mb-3">カードローディング</h3>
//         <CardLoading count={2} />
//       </div>

//       {/* ページローディングモーダル */}
//       {pageLoading && <PageLoading />}
//     </div>
//   )
// }

export default PageLoading