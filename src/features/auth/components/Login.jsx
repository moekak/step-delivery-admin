import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { API_ENDPOINTS } from '../../../config/config';

function Login() {

      const [name, setName] = useState("");
      const [password, setPassword] = useState("");
      const [authError , setAuthError] = useState("")
      const navigate = useNavigate()
      const {id} = useParams()

      const login = async(loginData) =>{
            const response = await axios.post(API_ENDPOINTS.LOGIN, loginData)
            return response.data
      }

      const {mutate, data, isPending, error} = useMutation({
            mutationFn: login,
            onError: (error)=>{
                  console.log(error);
                  
                  setAuthError(error.response.data.error.message)
                  
            },
            onSuccess: (data)=>{
                  const token = data["token"]
                  localStorage.setItem("token", token)
                  navigate(`/${id}`)
            }
      })

      const handleSubmit = (e) =>{
            setAuthError("")
            e.preventDefault()
            mutate({"name": name, "password": password})

      }

      return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                  <div className="max-w-md w-full space-y-8">
                        <div>
                              <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">アカウントにログイン</h2>
                              <p className="mt-2 text-center text-sm text-gray-600">ステップ配信管理システム</p>
                        </div>
                        
                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
                              <div className="space-y-6">
                                    {authError && (
                                          <div className="bg-red-50 border border-red-200 rounded-md p-4">
                                                <div className="text-sm text-red-600 text-left">{authError}</div>
                                          </div>
                                    )}

                                    <div>
                                          <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2 text-left">ユーザー名</label>
                                          <input
                                                id="username"
                                                name="username"
                                                type="text"
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                                                placeholder="ユーザー名を入力"
                                                onChange={(e)=> setName(e.target.value)}
                                                disabled={isPending}
                                          />
                                    </div>

                                    <div>
                                          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2 text-left">パスワード</label>
                                          <input
                                                id="password"
                                                name="password"
                                                type="password"
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                                                placeholder="パスワードを入力"
                                                onChange={(e)=> setPassword(e.target.value)}
                                                disabled={isPending}
                                          />
                                    </div>

                                    <div className="flex items-center justify-between">
                                          <div className="flex items-center">
                                                <input
                                                      id="remember-me"
                                                      name="remember-me"
                                                      type="checkbox"
                                                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                />
                                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">ログイン状態を保持</label>
                                          </div>

                                          <div className="text-sm">
                                                <span className="font-medium text-blue-600 hover:text-blue-500 cursor-pointer">パスワードを忘れた方</span>
                                          </div>
                                    </div>

                                    <div>
                                          <button
                                                disabled={isPending}
                                                onClick={handleSubmit}
                                                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                          >
                                                
                                                      <div className="flex items-center">
                                                            {isPending&&(
                                                                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>  
                                                            )}
                                                            
                                                            ログイン
                                                      </div>
                                          
                                          </button>
                                    </div>
                              </div>
                        </div>
                  </div>
            </div>
      )
}

export default Login