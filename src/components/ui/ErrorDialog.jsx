import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import React from 'react'
import { useCommonContext } from '../../context/CommonContext';
function ErrorDialog({mutate}) {
      const {setIsFetchError} = useCommonContext()

      return (
            <React.Fragment>
                  <Dialog
                        open={true}
                        aria-labelledby="alert-dialog-title"
                        aria-describedby="alert-dialog-description"
                        >
                        <DialogTitle id="alert-dialog-title">
                              データの取得に失敗しました
                        </DialogTitle>
                        <DialogContent>
                              <DialogContentText id="alert-dialog-description">
                                    サーバーからのデータ取得中にエラーが発生しました。時間をおいて再度お試しください。
                                    問題が解決しない場合は管理者にお問い合わせください。
                              </DialogContentText>

                        </DialogContent>
                        <DialogActions>
                              <Button onClick={()=> setIsFetchError(false)}>閉じる</Button>
                        </DialogActions>
                  </Dialog>
            </React.Fragment>

      )
}

export default ErrorDialog