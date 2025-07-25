import { SketchPicker } from 'react-color';
import { useState } from 'react';

import { useTagCommonContext } from '../../features/tag/context/TagCommonContext';

function ColorPicker({isPending}) {
      const [color, setColor] = useState('');
      const [showColorPicker, setShowColorPicker] = useState(false)
      const {sendingTagData, setSendingTagData}= useTagCommonContext()


      

      return (
            <div>
                  <button
                        disabled={isPending}
                        title='カスタム'
                        type="button"
                        className={`w-8 h-8 rounded-md border-2 transition-all relative ${sendingTagData.tag_color === color? 'border-gray-900 scale-110': 'border-gray-300 hover:border-gray-400'}`}
                        style={{ backgroundColor: sendingTagData["tag_color"] == color ? color  : '#f3f4f6'}}
                        onClick={() => setShowColorPicker(true)}
                  >
                        {sendingTagData.tag_color !== color && (
                              <i className="fas fa-palette text-gray-400 text-xs"></i>
                        )}
                  </button>
                  {showColorPicker &&  (
                        <div
                              className='fixed inset-0 bg-transparent bg-opacity-0 flex items-center justify-center p-4 z-50'
                              onClick={()=>{
                                    setShowColorPicker(false)
                              }}
                        >
                              <div
                                    style={{
                                          position: 'fixed',
                                          top: '43%', 
                                          right: '30%',
                                          zIndex: 999,
                                    }}
                              >
                                    <SketchPicker
                                          color={color}
                                          onChange={(color)=>{
                                                setColor(color.hex);
                                                setSendingTagData(prev=>({
                                                      ...prev,
                                                      tag_color: color.hex
                                                }));
                                          }}
                              />
                              </div>

                        </div>
                  )}
            </div>
      );
}

export default ColorPicker