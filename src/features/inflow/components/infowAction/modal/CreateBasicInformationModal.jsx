import React from 'react';
import { useInflowActionContext } from '../../../context/InflowActionContext';

function CreateBasicInformationModal() {
      const { newAction, setNewAction } = useInflowActionContext();
      return (
            <div className="space-y-4">
                  <h4 className="text-md font-medium text-gray-900 border-b border-gray-200 pb-2 text-left">
                        基本情報
                  </h4>
                  <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 text-left">
                              アクション名{' '}
                              <span className="text-red-500">*</span>
                        </label>
                        <input
                              type="text"
                              value={newAction.actionName}
                              o
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                              placeholder="例: 春のキャンペーン2024"
                        />
                  </div>
                  <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 text-left">
                              Liff ID <span className="text-red-500">*</span>
                        </label>
                        <input
                              type="text"
                              value={newAction.actionName}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                              placeholder="1234567890-AbcdEfgh"
                        />
                  </div>
            </div>
      );
}

export default CreateBasicInformationModal;
