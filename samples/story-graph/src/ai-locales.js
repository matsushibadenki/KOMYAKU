import { messages } from './locales.js';
Object.assign(messages.ja,{aiEnablePlan:'ChatGPTプランの利用を許可する'});
Object.assign(messages.en,{aiEnablePlan:'Enable ChatGPT plan access'});
Object.assign(messages['zh-CN'],{aiEnablePlan:'授权使用ChatGPT套餐'});
Object.assign(messages.ja,{
  writingAssist:'AI執筆支援',aiAccount:'ChatGPTアカウント',aiModel:'モデル',aiSendSource:'送信する本文を確認',aiEmptySource:'本文は空です。',aiRequest:'依頼内容',aiRequestPlaceholder:'例：静かな緊張感を保って、この場面の続きを書いてください。',aiResult:'提案',aiContinue:'続きを書く',aiPolish:'文章を整える',aiIdeas:'展開のアイデア',aiContinuePrompt:'このシーンの続きを、文体と登場人物の意図を保って書いてください。',aiPolishPrompt:'意味を保ちながら、文章のリズムと読みやすさを改善した案を提示してください。',aiIdeasPrompt:'このシーンからつながる展開のアイデアを3つ提案してください。',aiLoadingModels:'モデルを取得中…',aiGenerating:'生成中…',aiCompleted:'生成が完了しました。内容を確認して取り込めます。',aiApplied:'本文の末尾に追加しました。元に戻す操作もできます。',aiReady:'送信する内容を確認してください。',aiRefreshModels:'モデルを再取得',aiNewRequest:'新しい依頼',aiSend:'ChatGPTに送信',aiAppend:'本文の末尾に追加',ai_request_required:'依頼内容を入力してください。',ai_sign_in_required:'環境設定のAIからChatGPTに接続してください。接続済みの場合は再接続が必要です。',ai_plan_required:'ChatGPTプラン利用の許可が必要です。環境設定から再接続してください。',ai_output_limit:'提案が表示上限を超えました。短い回答を依頼してください。',ai_missing_request:'この依頼は取り込めません。新しい依頼を開始してください。',ai_network_error:'通信に失敗しました。接続を確認して再試行してください。',ai_refresh_wait:'認証の更新待ちです。少し待って再試行してください。',ai_cancelled:'生成を中止しました。途中の提案は取り込めません。',ai_model_unavailable:'利用できるモデルがありません。モデルを再取得してください。',ai_usage_limit:'ChatGPTのアプリ利用上限に達しました。ChatGPT設定の利用状況を確認してください。',ai_not_eligible:'このアカウントまたはワークスペースでは利用できません。',ai_unsupported:'現在の連携では、このリクエストを利用できません。',ai_stream_interrupted:'生成の完了を確認できませんでした。途中の提案は取り込めません。',ai_incomplete:'生成が未完了で終了しました。新しい依頼を試してください。',ai_empty_result:'提案が返りませんでした。依頼内容を変更して試してください。',auth_storage_failed:'認証情報の保存領域を利用できません。',authWritingLater:'本文ツールバーの「AI執筆支援」から、送信する内容を確認して依頼できます。'
});
Object.assign(messages.en,{
  writingAssist:'AI writing',aiAccount:'ChatGPT account',aiModel:'Model',aiSendSource:'Review manuscript to send',aiEmptySource:'The manuscript is empty.',aiRequest:'Your request',aiRequestPlaceholder:'Example: Continue the scene while preserving its quiet tension.',aiResult:'Suggestion',aiContinue:'Continue',aiPolish:'Polish',aiIdeas:'Plot ideas',aiContinuePrompt:'Continue this scene while preserving its style and character intentions.',aiPolishPrompt:'Suggest a revision that improves rhythm and readability while preserving the meaning.',aiIdeasPrompt:'Suggest three possible developments following this scene.',aiLoadingModels:'Loading models…',aiGenerating:'Generating…',aiCompleted:'Complete. Review the suggestion before adding it.',aiApplied:'Appended to the manuscript. You can undo this.',aiReady:'Review what you will send.',aiRefreshModels:'Reload models',aiNewRequest:'New request',aiSend:'Send to ChatGPT',aiAppend:'Append to manuscript',ai_request_required:'Enter your request.',ai_sign_in_required:'Connect ChatGPT in Preferences → AI. Saved sessions may need reconnection.',ai_plan_required:'ChatGPT plan permission is required. Reconnect in Preferences.',ai_output_limit:'The suggestion exceeded the display limit. Request a shorter answer.',ai_missing_request:'This request cannot be applied. Start a new request.',ai_network_error:'Communication failed. Check your connection and retry.',ai_refresh_wait:'Waiting until token renewal is allowed. Retry shortly.',ai_cancelled:'Generation cancelled. Partial suggestions cannot be applied.',ai_model_unavailable:'No model is available. Reload models.',ai_usage_limit:'The ChatGPT app usage limit was reached. Check usage in ChatGPT settings.',ai_not_eligible:'This account or workspace cannot use this integration.',ai_unsupported:'This request is not supported by the current integration.',ai_stream_interrupted:'Could not confirm completion. Partial suggestions cannot be applied.',ai_incomplete:'Generation ended incomplete. Start a new request.',ai_empty_result:'No suggestion was returned. Try a different request.',auth_storage_failed:'Credential storage is unavailable.',authWritingLater:'Use AI writing in the manuscript toolbar to review and send a request.'
});
Object.assign(messages['zh-CN'],{
  writingAssist:'AI写作辅助',aiAccount:'ChatGPT账户',aiModel:'模型',aiSendSource:'查看将发送的正文',aiEmptySource:'正文为空。',aiRequest:'请求内容',aiRequestPlaceholder:'例如：延续此场景，保留安静而紧张的氛围。',aiResult:'建议',aiContinue:'续写',aiPolish:'润色',aiIdeas:'情节创意',aiContinuePrompt:'续写此场景，保留文风和人物意图。',aiPolishPrompt:'在保留原意的基础上，提出改善节奏和可读性的建议。',aiIdeasPrompt:'提出后续发展的三个创意。',aiLoadingModels:'正在获取模型…',aiGenerating:'正在生成…',aiCompleted:'生成完成，请查看后再添加。',aiApplied:'已添加至正文末尾，可撤销。',aiReady:'请确认将发送的内容。',aiRefreshModels:'重新获取模型',aiNewRequest:'新请求',aiSend:'发送至ChatGPT',aiAppend:'添加至正文末尾',ai_request_required:'请输入请求内容。',ai_sign_in_required:'请在偏好设置→AI中连接ChatGPT。已保存的会话可能需要重新连接。',ai_plan_required:'需要授权使用ChatGPT套餐，请在偏好设置中重新连接。',ai_output_limit:'建议超出显示上限，请要求更短的回复。',ai_missing_request:'无法应用此请求，请发起新请求。',ai_network_error:'通信失败，请检查网络后重试。',ai_refresh_wait:'正在等待允许更新凭据的时间，请稍后重试。',ai_cancelled:'已取消生成，无法应用未完成的建议。',ai_model_unavailable:'没有可用模型，请重新获取。',ai_usage_limit:'已达到ChatGPT应用使用上限，请在ChatGPT设置中查看使用情况。',ai_not_eligible:'此账户或工作区无法使用此集成。',ai_unsupported:'当前集成不支持此请求。',ai_stream_interrupted:'无法确认生成完成，未完成的建议无法应用。',ai_incomplete:'生成未完成，请发起新请求。',ai_empty_result:'未返回建议，请尝试其他请求。',auth_storage_failed:'无法使用凭据存储。',authWritingLater:'通过正文工具栏的「AI写作辅助」确认内容后发送请求。'
});

for(const [language,values] of Object.entries({
 ja:{aiUseWhole:'本文全体に切り替え',aiCompare:'原文と提案の差分を表示',aiReplace:'選択範囲を提案に置換',aiSaveVersion:'採用した本文を版として保存',aiVersionMessage:'AI提案を採用',ai_invalid_selection:'有効な文章の範囲を選択して、もう一度開いてください。',aiApplied:'提案を取り込みました。元に戻す操作もできます。'},
 en:{aiUseWhole:'Use whole scene',aiCompare:'Compare original and suggestion',aiReplace:'Replace selected range',aiSaveVersion:'Save adopted prose as a version',aiVersionMessage:'Adopted AI suggestion',ai_invalid_selection:'Select a valid text range and reopen assistance.',aiApplied:'Suggestion applied. You can undo it.'},
 'zh-CN':{aiUseWhole:'改为整个场景',aiCompare:'比较原文与建议',aiReplace:'替换所选范围',aiSaveVersion:'将采用的正文保存为版本',aiVersionMessage:'采用AI建议',ai_invalid_selection:'请选择有效文本范围后重新打开辅助。',aiApplied:'已应用建议，可以撤销。'}
}))Object.assign(messages[language],values);

for (const [language, values] of Object.entries({
  ja: {
    aiReferenceScene: '参考シーン',
    aiNoReference: '参考シーンなし',
    aiSendHint: '「ChatGPTに送信」を押すと、確認欄の対象本文、選択した参考シーンのタイトルと本文、依頼内容をOpenAIに送信し、選択したアカウントのChatGPTプランの利用枠を使用します。',
    aiSelectionOnly: '対象本文は選択範囲のみです。',
    aiWholeScene: '対象本文はシーン全体です。',
    ai_invalid_reference: '別のシーンを参考資料として選択してください。',
    ai_source_changed: '対象の本文または参考シーンが変わりました。新しい依頼を作成してください。',
    ai_context_limit: '対象本文と参考資料が合計の上限を超えています。対象範囲を絞るか、参考シーンを外してください。',
  },
  en: {
    aiReferenceScene: 'Reference scene',
    aiNoReference: 'No reference scene',
    aiSendHint: 'Send to ChatGPT shares the previewed target text, any selected reference scene’s title and text, and your request with OpenAI using the selected account’s ChatGPT plan.',
    aiSelectionOnly: 'The target is the selected passage.',
    aiWholeScene: 'The target is the entire scene.',
    ai_invalid_reference: 'Choose a different scene as a reference.',
    ai_source_changed: 'The target text or reference scene changed. Start a new request.',
    ai_context_limit: 'The target and reference exceed the combined limit. Select a shorter passage or remove the reference scene.',
  },
  'zh-CN': {
    aiReferenceScene: '参考场景',
    aiNoReference: '无参考场景',
    aiSendHint: '点击「发送至ChatGPT」会将预览中的目标正文、所选参考场景的标题和正文以及请求发送给OpenAI，并使用所选账户的ChatGPT套餐额度。',
    aiSelectionOnly: '目标正文仅包含所选段落。',
    aiWholeScene: '目标正文包含整个场景。',
    ai_invalid_reference: '请选择另一个场景作为参考。',
    ai_source_changed: '目标正文或参考场景已更改。请新建请求。',
    ai_context_limit: '目标正文与参考资料合计超出上限。请缩小选区或移除参考场景。',
  },
})) Object.assign(messages[language], values);
