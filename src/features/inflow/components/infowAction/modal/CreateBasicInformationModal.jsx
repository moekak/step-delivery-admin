import React, { useEffect } from 'react';
import { useInflowActionContext } from '../../../context/InflowActionContext';
import { Skeleton } from '@mui/material';
import { useInflowActionCreateContext } from '../../../context/InflowActionCreateContext';

function CreateBasicInformationModal({setData, data, isFetching}) {

      console.log(data);
      

      return (
            <div className="space-y-4">
                  <div>
                        {isFetching ? (
                              <>
                                    <Skeleton 
                                          variant="text" 
                                          width="30%" 
                                          height={20} 
                                          sx={{ marginBottom: '4px' }}
                                    />
                                    <Skeleton 
                                          variant="rounded" 
                                          width="100%" 
                                          height={40}
                                          sx={{ borderRadius: '6px' }}
                                    />
                              </>
                        ) : (
                              <>
                                    <label className="block text-sm font-medium text-gray-700 mb-1 text-left">
                                          アクション名{' '}
                                          <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                          type="text"
                                          value={data.action_name ?? ""}
                                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                          placeholder="例: 春のキャンペーン2024"
                                          onChange={(e)=>{
                                                setData((prev)=>({
                                                      ...prev,
                                                      action_name: e.target.value
                                                }))
                                          }}
                                    />
                              </>
                        )}
                  </div>
            </div>
      );
}

export default CreateBasicInformationModal;
