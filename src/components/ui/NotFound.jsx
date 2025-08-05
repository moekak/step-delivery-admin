import React from 'react';

const NotFoundPage = () => {
  // React RouterのuseNavigateの代わりに、通常のJavaScriptでナビゲーション
      const handleGoHome = () => {
            window.location.href = '/';
      };

      const handleGoBack = () => {
            window.history.back();
      };

      return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                  {/* メインコンテンツ */}
                  <div className="w-full max-w-2xl mx-auto px-4">
                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
                              <div className="p-8 md:p-12 text-center">
                                    {/* 404アイコン */}
                                    <div className="mb-8">
                                          <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6">
                                                <i className="fas fa-exclamation-triangle text-4xl text-gray-400"></i>
                                          </div>
                                          <h2 className="text-6xl font-bold text-gray-300 mb-4">404</h2>
                                    </div>

                                    {/* メッセージ */}
                                    <div className="mb-8">
                                          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                                                お探しのページが見つかりません
                                          </h3>
                                          <p className="text-gray-600 mb-2">
                                                申し訳ございませんが、お探しのページは存在しないか、移動した可能性があります。
                                          </p>
                                          <p className="text-gray-600">
                                                URLが正しいかご確認いただくか、以下のボタンからホームに戻ってください。
                                          </p>
                                    </div>

                                    {/* アクションボタン */}
                                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
                                          <button
                                                onClick={handleGoBack}
                                                className="inline-flex items-center px-6 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors font-medium"
                                          >
                                                <i className="fas fa-arrow-left mr-2"></i>
                                                前のページに戻る
                                          </button>
                                    </div>

                              </div>
                        </div>
                  </div>
            </div>
      );
};

export default NotFoundPage;