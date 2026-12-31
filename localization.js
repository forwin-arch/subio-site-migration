const STORAGE_KEY = "subio.ui-language.v1";
const PAGE_METADATA = {
  ko: {
    title: "AI 영상 자막 자동 생성·번역 앱 Subio | SRT 자막 Android APK",
    description: "AI 영상 자막 자동 생성과 동영상 자막 번역을 돕는 Subio Android 앱. 음성에서 타임코드 자막을 만들고 SRT 대사를 번역·미리보기한 뒤 저장하세요. 웹에서는 계정·AI 키·코인을 관리합니다."
  },
  en: {
    title: "AI Video Subtitle Generator & Translator | Subio Android App",
    description: "Create video subtitles and translate SRT dialogue with the Subio Android app. Preview timestamped subtitles before saving. Manage your account, AI keys, and credits on the website."
  }
};

const translations = [
  ["개인정보 처리방침", "Privacy Policy"],
  ["AI 공급자 API 키가 Firebase 서버 저장소에 저장되고 자막 요청 처리에 사용되는 데 동의합니다.", "I agree that my AI provider API key will be stored in Firebase server storage and used to process subtitle requests."],
  ["API 키를 서버에 저장하려면 동의 확인란을 선택해 주세요.", "Check the consent box before storing your API key on the server."],
  ["Subio 웹에서 계정, AI 공급자 키, 코인을 관리하고 Android APK에서 영상 자막을 번역하세요.", "Manage your account, AI provider keys, and credits on the Subio website; translate video subtitles in the Android APK."],
  ["Subio — 영상 자막 서비스", "Subio — Video Subtitle Service"],
  ["영상 자막 작업실", "Video Subtitle Studio"],
  ["서비스 안내", "Service information"],
  ["사용 안내", "How to use"],
  ["간단 사용 안내", "Quick guide"],
  ["3단계", "3 steps"],
  ["Google 로그인과 키 등록", "Sign in and add API keys"],
  ["Google 로그인 후 AI 설정에서 필요한 공급자 키를 등록하고 음성·번역 AI를 선택하세요.", "Sign in with Google, add the provider keys you need in AI settings, and choose speech and translation providers."],
  ["영상 자막 확인", "Process and preview subtitles"],
  ["같은 계정으로 APK에 로그인하고 영상을 선택해 자막을 만들고 미리보세요.", "Sign in to the APK with the same account, choose a video, and preview the subtitles."],
  ["코인 확인 후 저장", "Confirm coins and save"],
  ["예상 차감 코인을 확인·확정한 뒤 SRT를 원하는 위치에 저장하세요.", "Review and confirm the estimated coin deduction, then save the SRT wherever you like."],
  ["계정 및 AI 키 관리", "Manage account and AI keys"],
  ["APK 전용", "APK only"],
  ["Android APK 다운로드", "Download Android APK"],
  ["웹에서는 계정·AI 키·코인을 관리하고, 영상 자막 생성과 번역은 Android APK에서 이용하세요.", "Manage your account, AI keys, and credits on the website; use the Android APK to create and translate video subtitles."],
  ["영상 자막 작업은 Android APK에서", "Video subtitle work is available in the Android APK"],
  ["웹페이지에서는 영상 파일을 처리하거나 자막을 변환하지 않습니다. 영상 자막 생성·번역, 미리보기와 SRT 저장은 Android APK에서 이용할 수 있습니다.", "The website does not process video files or convert subtitles. Create and translate subtitles, preview them, and save SRT files in the Android APK."],
  ["영상 자막 변환은 Android APK에서만 사용할 수 있습니다.", "Video subtitle conversion is available only in the Android APK."],
  ["Android APK에서 사용", "Use Android APK"],
  ["영상 자막 생성·번역은 Android APK에서만 제공합니다. 자막을 미리보기로 확인한 뒤 SRT로 저장할 수 있습니다.", "Video subtitle creation and translation are available only in the Android APK. Preview subtitles and save them as SRT."],
  ["영상 자막 변환은 Android APK에서만 가능합니다.", "Video subtitle processing is available only in the Android APK."],
  ["웹에서는 계정·AI 키·코인만 관리할 수 있습니다.", "The website is for account, AI key, and credit management only."],
  ["AI 영상 자막 자동 생성·번역", "AI video subtitle generation and translation"],
  ["Subio Android 앱", "Subio Android app"],
  ["동영상 자막 자동 생성과 SRT 번역을 Android APK에서 이용하세요. 웹에서는 계정·AI 공급자 키·코인을 관리합니다.", "Create video subtitles and translate SRT dialogue in the Subio Android app. Manage your account, AI provider keys, and credits on the website."],
  ["AI 영상 자막 생성부터 SRT 번역까지", "AI video subtitles and SRT translation"],
  ["Subio는 AI 영상 자막 자동 생성과 동영상 자막 번역을 돕는 Android 앱입니다. 영상 오디오에서 타임코드가 포함된 원어 자막을 만들고, 선택한 AI로 대사를 번역한 뒤 미리보기와 SRT 자막 파일 저장을 지원합니다. 웹페이지는 Google 계정, AI 공급자 API 키, 코인 관리용이며 영상 처리는 하지 않습니다.", "Subio is an Android app for AI video subtitle generation and translation. Create timestamped source subtitles from video audio, translate dialogue with your selected AI, preview the result, and save it as an SRT subtitle file. Use the website to manage your Google account, AI provider API keys, and credits; video processing is not available on the website."],
  ["영상 자막·SRT 번역 자주 묻는 질문", "Video subtitles and SRT translation FAQs"],
  ["AI 영상 자막 자동 생성은 어디에서 하나요?", "Where can I generate AI video subtitles?"],
  ["Subio의 동영상 자막 생성·번역은 Android APK에서 제공합니다. 영상에서 음성을 구간별로 처리해 자막을 만들고, 결과를 미리보기한 뒤 SRT 자막 파일로 저장합니다. 웹사이트에서는 계정, AI 키와 코인만 관리합니다.", "Subio creates and translates video subtitles in the Android APK. It processes audio in segments, lets you preview the subtitles, and saves the result as an SRT file. The website only manages accounts, AI keys, and credits."],
  ["SRT 번역은 어떤 AI 공급자를 사용할 수 있나요?", "Which AI providers can I use for SRT translation?"],
  ["음성 인식 AI Gemini 또는 OpenAI가 타임코드가 있는 원어 자막을 만들고, 텍스트 번역 AI Gemini, OpenAI, DeepL 또는 Anthropic이 SRT 대사만 번역합니다. 원본 자막 번호와 타임코드는 보존합니다.", "Gemini or OpenAI speech AI creates source subtitles with timestamps. Gemini, OpenAI, DeepL, or Anthropic text AI translates only the SRT dialogue while preserving the original cue numbers and timestamps."],
  ["긴 영상·MP4 자막 작업도 가능한가요?", "Can I process long videos and MP4 subtitles?"],
  ["Android 앱은 기기에서 선택한 영상의 오디오를 구간별로 처리하고 완료된 작업을 이어갈 수 있도록 설계되었습니다. 실제 처리 가능 여부와 완료 시간은 파일 코덱, 기기, 네트워크와 AI 공급자 제한에 따라 달라질 수 있습니다. 영상 링크 다운로드 기능은 제공하지 않습니다.", "The Android app processes audio from a video selected on your device in segments and is designed to resume completed work. File codecs, device capability, network conditions, and AI provider limits can affect whether a job completes and how long it takes. Video-link downloading is not provided."],
  ["파일 특성에 따라 번역이 지원되지 않거나 작업이 중단될 수 있습니다.", "Depending on the file, translation may be unsupported or stop before completion."],
  ["AI 에이전시의 특성에 따라 번역이 불가하거나 제한될 수 있습니다.", "Depending on the AI provider, translation may be unavailable or limited."],
  ["Wi-Fi에서는 모바일 데이터보다 빠를 수 있지만, 속도는 네트워크·기기·AI 공급자 응답에 따라 달라집니다.", "Wi-Fi may be faster than mobile data, but speed depends on the network, device, and AI provider response."],
  ["같은 구간에서 오류가 반복되면 파일 특성으로 번역을 완료하지 못할 수 있습니다.", "Repeated errors on the same segment may mean the file's characteristics prevent translation from completing."],
  ["영상 자막 생성과 번역은 Android APK에서만 이용할 수 있습니다. 웹페이지에서는 영상 파일을 처리하지 않습니다.", "Video subtitle creation and translation are available only in the Android APK. The website does not process video files."],
  ["확정 버튼을 누르면 서버 잔액에서 한 번만 차감됩니다. 확정 전에는 SRT를 다운로드할 수 없습니다.", "Confirming deducts the amount once from your server balance. SRT downloads stay locked until you confirm."],
  ["선택한 공급자별 API 사용료는 해당 키 소유자의 공급자 계정에 청구됩니다.", "API usage is billed by each provider to the account that owns the selected key."],
  ["Google 로그인 후 등록된 키를 확인할 수 있습니다.", "Sign in with Google to view your registered keys."],
  ["아직 등록된 키가 없습니다. 공급자에서 발급한 키를 추가하세요.", "No keys registered yet. Add a key issued by your provider."],
  ["현재 페이지에서 일치하는 계정을 찾지 못했습니다.", "No matching accounts were found on this page."],
  ["계정 목록을 불러오는 중입니다.", "Loading the account list…"],
  ["먼저 계정 목록에서 지급 대상을 선택하세요.", "Select an account from the list first."],
  ["음성/번역 공급자 관리", "Manage speech and translation providers"],
  ["AI 키 설정", "AI key settings"],
  ["AI 공급자 선택을 저장하지 못했습니다:", "Could not save AI provider selection:"],
  ["선택할 기능에 필요한 공급자 키를 먼저 추가하고 선택하세요.", "Add and select the provider keys needed for each feature."],
  ["새 계정의 코인 내역을 불러옵니다.", "Loading coin history for the new account."],
  ["Google 로그인 후 PayPal 충전 상태를 확인할 수 있습니다.", "Sign in with Google to check PayPal top-up status."],
  ["코인 변경", "Coin adjustment"],
  ["날짜 정보 없음", "Date unavailable"],
  ["관리자 권한 확인 후 계정 목록이 표시됩니다.", "The account list will appear after admin access is verified."],
  ["관리자 권한을 확인할 수 없습니다.", "Could not verify admin access."],
  ["회원 목록을 불러오고 있습니다.", "Loading member list…"],
  ["회원 목록이 비어 있습니다.", "The member list is empty."],
  ["가입 계정이 없습니다.", "No registered accounts."],
  ["이름 없는 계정", "Unnamed account"],
  ["이메일 없음", "No email"],
  ["비활성 계정", "Disabled account"],
  ["계정 비활성", "Account disabled"],
  ["지급 대상 선택", "Select recipient"],
  ["저장할 공급자 API 키를 입력해 주세요.", "Enter the provider API key to save."],
  ["API 키에 사용할 수 없는 문자가 있습니다. 공급자 콘솔에서 키를 다시 복사해 주세요.", "The API key contains unsupported characters. Copy it again from your provider console."],
  ["먼저 Google 계정으로 로그인해 주세요.", "Sign in with your Google account first."],
  ["계정에 공급자 키를 저장하려면 Google 로그인 후 등록하세요.", "Sign in with Google to save a provider key to your account."],
  ["결제 완료 여부를 서버에서 확인하지 못했습니다. 다시 상태를 확인해 주세요:", "The server could not verify whether payment completed. Check the status again:"],
  ["코인 차감 확정 후 SRT를 다운로드할 수 있습니다.", "Download the SRT after confirming the coin deduction."],
  ["코인 차감 확정 후 SRT를 저장할 수 있습니다.", "Save the SRT after confirming the coin deduction."],
  ["변환하려면 먼저 Google 계정으로 로그인하세요.", "Sign in with Google before processing."],
  ["음성 공급자 키가 필요합니다.", "A speech provider key is required."],
  ["텍스트 번역 공급자 키가 필요합니다.", "A text translation provider key is required."],
  ["음성 AI와 번역 AI는 별도로 선택합니다.", "Choose speech and translation AI separately."],
  ["번역 AI: ", "Translation AI: "],
  ["회원 목록을 불러오지 못했습니다.", "Could not load the member list."],
  ["관리자 로그인을 확인할 수 없습니다.", "Could not verify the admin sign-in."],
  ["관리자 로그인 완료", "Admin signed in successfully"],
  ["저장된 키 설정 형식이 올바르지 않습니다.", "The saved key settings are invalid."],
  ["계정 코인 잔액을 불러오지 못했습니다:", "Could not load the account coin balance:"],
  ["인증된 계정 키 목록을 불러왔습니다. 키 원문은 서버에서 반환하지 않습니다.", "Loaded registered account keys. Key values are never returned by the server."],
  ["회원 목록을 더 불러오지 못했습니다:", "Could not load more members:"],
  ["공급자 키를 저장하지 못했습니다:", "Could not save provider key:"],
  ["공급자 키를 삭제하지 못했습니다:", "Could not delete provider key:"],
  ["공급자 키를 선택하지 못했습니다:", "Could not select provider key:"],
  ["로그아웃에 실패했습니다:", "Could not sign out:"],
  ["오디오 녹음에 실패했습니다.", "Audio recording failed."],
  ["오디오 녹음이 중단됐습니다.", "Audio recording was interrupted."],
  ["녹음된 오디오 구간이 비어 있습니다.", "The recorded audio segment is empty."],
  ["오디오 구간이 비어 있습니다.", "The audio segment is empty."],
  ["번역 AI: ", "Translation AI: "],
  ["회원 목록을 불러오지 못했습니다.", "Could not load the member list."],
  ["관리자 로그인을 확인할 수 없습니다.", "Could not verify the admin sign-in."],
  ["관리자 로그인 완료", "Admin signed in successfully"],
  ["저장된 키 설정 형식이 올바르지 않습니다.", "The saved key settings are invalid."],
  ["PayPal 가맹점 설정이 아직 완료되지 않았습니다.", "PayPal merchant setup is not complete yet."],
  ["충전 상품을 선택하세요.", "Choose a top-up package."],
  ["충전 상품 선택", "Choose a top-up package"],
  ["상품을 선택하면 결제를 진행할 수 있습니다.", "Choose a package to continue to checkout."],
  ["PayPal 결제 버튼을 준비하고 있습니다.", "Preparing the PayPal checkout button."],
  ["PayPal 버튼을 불러오지 못했습니다.", "Could not load the PayPal button."],
  ["충전 상품", "Top-up package"],
  ["PayPal 결제를 시작하지 못했습니다. 결제 설정과 네트워크를 확인해 주세요.", "Could not start PayPal payment. Check payment setup and your network."],
  ["PayPal 결제가 서버에서 확인되었습니다.", "PayPal payment was verified by the server."],
  ["계정 코인 잔액을 불러오지 못했습니다:", "Could not load the account coin balance:"],
  ["인증된 계정 키 목록을 불러왔습니다. 키 원문은 서버에서 반환하지 않습니다.", "Loaded registered account keys. Key values are never returned by the server."],
  ["키 목록을 불러오지 못했습니다:", "Could not load the key list:"],
  ["계정 목록을 불러오지 못했습니다:", "Could not load the account list:"],
  ["회원 목록을 더 불러오지 못했습니다:", "Could not load more members:"],
  ["공급자 키를 선택했습니다.", "Provider key selected."],
  ["공급자 키를 삭제했습니다.", "Provider key deleted."],
  ["공급자 키를 저장하지 못했습니다:", "Could not save provider key:"],
  ["공급자 키를 삭제하지 못했습니다:", "Could not delete provider key:"],
  ["공급자 키를 선택하지 못했습니다:", "Could not select provider key:"],
  ["저장된 API 키를 삭제하지 못했습니다:", "Could not delete the saved API key:"],
  ["로그아웃에 실패했습니다:", "Could not sign out:"],
  ["로그인에 실패했습니다.", "Sign-in failed."],
  ["로그인에 실패했습니다. 3초 후 다시 시도해 주세요.", "Sign-in failed. Please try again in 3 seconds."],
  ["로그인 완료", "Signed in successfully"],
  ["PayPal 거래는 서버에서 검증됐습니다.", "The PayPal transaction was verified by the server."],
  ["기존 quote가 만료되어 최신 처리량으로 다시 계산했습니다. 확인 후 다시 확정해 주세요.", "The previous estimate expired and was recalculated from processed audio. Review and confirm again."],
  ["서버에서 quote, 잔액 및 중복 차감을 확인하고 있습니다.", "Verifying the estimate, balance, and duplicate charge on the server."],
  ["실패: ", "Failed: "],
  ["새 코인 quote를 만들지 못했습니다:", "Could not create a new coin estimate:"],
  ["코인 차감이 확정되지 않았습니다:", "The coin deduction was not confirmed:"],
  ["오디오 녹음에 실패했습니다.", "Audio recording failed."],
  ["오디오 녹음이 중단됐습니다.", "Audio recording was interrupted."],
  ["녹음된 오디오 구간이 비어 있습니다.", "The recorded audio segment is empty."],
  ["오디오 구간이 비어 있습니다.", "The audio segment is empty."],
  ["이 계정의 공급자 키를 삭제할까요?", "Delete the provider key for this account?"],
  ["현재", "Current"],
  ["잔액", "Balance"],
  ["경과 ", "Elapsed "],
  ["예상 남은 시간 ", "Estimated time remaining "],
  ["영상 파일을 로컬에서 읽는 중...", "Reading the video file on this device…"],
  ["영상에서 오디오 구간을 추출하는 중...", "Extracting audio segments from the video…"],
  ["이 영상에서 음성을 추출하지 못했습니다. 영상에 오디오가 있는지 확인해 주세요.", "Could not extract audio from this video. Check that it contains an audio track."],
  ["FFmpeg 오디오 구간 목록을 읽지 못했습니다.", "Could not read the FFmpeg audio segment list."],
  ["FFmpeg가 예상하지 못한 오디오 파일을 생성했습니다.", "FFmpeg generated an unexpected audio file."],
  ["추출된 MP3 구간이 비어 있습니다.", "The extracted MP3 segment is empty."],
  ["추출된 오디오 구간이 Firebase 함수 요청 한도를 넘었습니다. 구간 길이를 줄여 다시 시도해 주세요.", "The extracted audio segment exceeds the Firebase Function request limit. Shorten the segment and try again."],
  ["오디오 구간이 서버 함수 요청 한도를 넘었습니다. 구간 길이를 줄여 다시 시도해 주세요.", "The audio segment exceeds the server function request limit. Shorten the segment and try again."],
  ["대용량 영상 재생을 시작하지 못했습니다: ", "Could not start large-video playback: "],
  ["브라우저가 영상 재생 중 오류를 보고했습니다.", "The browser reported a video playback error."],
  ["오디오 캡처 중 영상이 일시 중지됐습니다. 변환 중에는 재생을 멈추지 마세요.", "Video playback was paused during audio capture. Do not pause playback while processing."],
  ["영상 재생이 1분 이상 진행되지 않아 오디오 캡처를 중단했습니다.", "Audio capture stopped because video playback did not advance for over a minute."],
  ["영상 정보를 읽지 못했습니다.", "Could not read video information."],
  ["이 브라우저는 오디오 녹음을 지원하지 않아 대용량 영상을 처리할 수 없습니다.", "This browser cannot process large videos because it does not support audio recording."],
  ["대용량 영상을 재생할 수 있는 플레이어를 찾지 못했습니다.", "Could not find a player capable of playing large videos."],
  ["이 영상에서 오디오를 캡처하지 못했습니다. 영상에 지원되는 오디오 트랙이 있는지 확인해 주세요.", "Could not capture audio from this video. Check that it has a supported audio track."],
  ["녹음된 오디오 구간이 Firebase 함수 요청 한도를 넘었습니다. 더 짧은 오디오 구간으로 다시 시도해 주세요.", "The recorded audio segment exceeds the Firebase Function request limit. Try a shorter audio segment."],
  ["영상 파일을 읽지 못했습니다. 파일을 다시 선택하고, OneDrive 등 클라우드 파일이면 기기에 내려받아 주세요. (", "Could not read the video file. Select it again; if it is in cloud storage such as OneDrive, download it to your device. ("],
  ["음성 공급자가 자막 문장을 반환하지 않았습니다.", "The speech provider did not return subtitle text."],
  ["음성 공급자가 올바른 SRT 번호, 타임코드 또는 자막 문장을 반환하지 않았습니다.", "The speech provider returned an invalid SRT cue number, timestamp, or subtitle."],
  ["음성 공급자 응답 형식이 올바르지 않습니다.", "The speech provider returned an invalid response format."],
  ["Firebase 변환 함수를 사용할 수 없습니다.", "The Firebase processing function is unavailable."],
  ["자막 없음 · ", "No subtitles · "],
  ["원어 자막을 만들 수 있어요.", "can create source-language subtitles."],
  ["언어를 선택하세요.", "Choose a language."],
  ["음성 인식 요청 중...", "Speech recognition request in progress…"],
  ["음성 인식 완료", "Speech recognition complete"],
  ["무료 가입 코인", "Free signup coins"],
  ["PayPal 충전 코인", "PayPal top-up coins"],
  ["관리자 지급 코인", "Admin-granted coins"],
  ["작업 차감 코인", "Job usage deduction"],
  ["환불 문의: ", "Refund inquiries: "],
  ["영상의 언어 장벽을", "Break language barriers"],
  ["가볍게 넘어요.", "with ease."],
  ["웹은 짧은 영상, 대용량 영상은 Android 앱에서 번역하고 자막을 SRT로 저장하세요.", "Translate short videos on the web and larger videos in the Android app, then save subtitles as SRT."],
  ["오늘의 장면을", "Today's scene"],
  ["내 언어로", "in your language"],
  ["서비스 요약", "Service overview"],
  ["서비스 요금", "Service pricing"],
  ["충전 시 상품 기본 코인만큼 추가 지급", "Get bonus coins equal to the package's base amount"],
  ["MP4 · MOV · WebM · AVI 등", "MP4 · MOV · WebM · AVI, etc."],
  ["번역 1분당 1코인", "1 coin per minute translated"],
  ["가입 혜택", "Welcome bonus"],
  ["100코인 무료 제공", "100 free coins"],
  ["오픈기념 할인", "Opening special"],
  ["내 코인 잔액", "My coin balance"],
  ["로그인 후 잔액 확인", "Sign in to view balance"],
  ["로그인 후 확인", "Sign in to view"],
  ["로그인 후 잔액 확인", "Sign in to view balance"],
  ["로그인 후 코인을 충전할 수 있습니다.", "Sign in to top up coins."],
  ["로그인 후 코인 내역을 확인할 수 있습니다.", "Sign in to view your coin history."],
  ["Google 로그인 후 코인 내역을 불러옵니다.", "Sign in with Google to load your coin history."],
  ["로그인 후 AI 설정", "Sign in to configure AI"],
  ["Google 로그인 후 공급자를 선택할 수 있습니다.", "Sign in with Google to choose providers."],
  ["Google 로그인 후 AI 설정", "Sign in with Google to configure AI"],
  ["로그인 후", "After signing in"],
  ["Google 로그인", "Sign in with Google"],
  ["로그아웃", "Sign out"],
  ["로그인되지 않음", "Not signed in"],
  ["로그인 필요", "Sign-in required"],
  ["로그인됨", "Signed in"],
  ["로그인", "Sign in"],
  ["Firebase 미설정", "Firebase not configured"],
  ["Firebase 설정 필요", "Firebase setup required"],
  ["Firebase 연결 실패", "Firebase connection failed"],
  ["Firebase 초기화에 실패했습니다:", "Firebase initialization failed:"],
  ["작업실", "Workspace"],
  ["내 영상", "My videos"],
  ["AI 설정", "AI settings"],
  ["코인 충전", "Coin top-up"],
  ["서비스 안내", "How it works"],
  ["영상 열기", "Open a video"],
  ["웹에서 영상 열기", "Open a video on the web"],
  ["Android APK 다운로드", "Download Android APK"],
  ["YOUR LIBRARY", "YOUR LIBRARY"],
  ["최근 영상", "Recent videos"],
  ["이 기기에만 표시", "Visible on this device only"],
  ["아직 영상이 없어요. 위에서 파일을 열어보세요.", "No videos yet. Choose a file above to begin."],
  ["영상 선택 대기 중", "Waiting for a video"],
  ["자막", "Subtitles"],
  ["자막 없음", "No subtitles"],
  ["자막 끄기", "Turn subtitles off"],
  ["원본 언어", "Source language"],
  ["자동 감지 · 선택한 음성 AI", "Auto-detect · selected speech AI"],
  ["변환 언어", "Target language"],
  ["변환 언어 선택", "Choose a target language"],
  ["선택한 음성 AI가 원본 음성 언어를 감지합니다.", "The selected speech AI detects the source language."],
  ["음성 인식 후 선택한 번역 AI가 SRT 대사만 번역합니다.", "After transcription, the selected translation AI translates only the SRT dialogue."],
  ["변환 AI: ", "AI for this job: "],
  ["AI 설정에서 API 키 등록", "Add an API key in AI settings"],
  ["작업 코인 정산", "Job coin estimate"],
  ["전체 작업을 완료한 뒤 예상 차감액이 표시됩니다.", "The estimated deduction appears when processing is complete."],
  ["확정 전에는 코인이 차감되지 않으며 SRT 다운로드도 잠깁니다.", "Coins are not deducted and SRT downloads remain locked until you confirm."],
  ["코인 차감 확정", "Confirm coin deduction"],
  ["브라우저가 HTML 영상 재생을 지원하지 않습니다.", "This browser does not support HTML video playback."],
  ["영상을 선택하면 여기에 재생돼요", "Your video will play here once selected"],
  ["영상 자막 변환은 Android APK에서만 가능합니다.", "Video subtitle processing is available only in the Android APK."],
  ["SRT 다운로드", "Download SRT"],
  ["자막 파일 불러오기", "Load subtitle file"],
  ["AI CONFIGURATION", "AI CONFIGURATION"],
  ["계정 동기화", "Account sync"],
  ["공급자 자격 증명", "Provider credentials"],
  ["내 AI 키", "My AI keys"],
  ["사용할 AI 공급자의 API 키를 등록하세요.", "Add an API key for the AI provider you want to use."],
  ["음성 자막 생성 AI", "Speech-to-subtitle AI"],
  ["오디오에서 원어와 타임코드 자막을 생성합니다.", "Creates source-language subtitles with timestamps from audio."],
  ["텍스트 번역 AI", "Text translation AI"],
  ["생성된 SRT의 대사만 번역합니다.", "Translates only the dialogue in the generated SRT."],
  ["음성 AI와 번역 AI는 별도로 선택합니다. 각 기능에 등록된 공급자 키가 필요합니다.", "Choose speech and translation providers separately. Each feature needs a registered provider key."],
  ["AI 공급자", "AI provider"],
  ["API 키 발급 ↗", "Get API key ↗"],
  ["표시 이름", "Display name"],
  ["예: 개인 Gemini", "e.g. Personal Gemini"],
  ["API 키", "API key"],
  ["공급자에서 발급한 API 키", "API key issued by your provider"],
  ["계정에 키 추가", "Add key to account"],
  ["등록된 AI 키", "Registered AI keys"],
  ["등록된 AI 키 이용료는 AI 공급자에 확인하시기 바랍니다.", "Please check with your AI provider for fees associated with registered API keys."],
  ["로그인 후 등록된 키를 확인할 수 있습니다.", "Sign in to view your registered keys."],
  ["SUBIO CREDITS", "SUBIO CREDITS"],
  ["코인 내역", "Coin history"],
  ["내역 새로고침", "Refresh history"],
  ["PayPal 결제 완료 후 코인이 지급됩니다.", "Coins are credited after PayPal payment is confirmed."],
  ["오픈기념 반값 할인 · 충전 시 기본 코인만큼 할인 지급", "Opening special 50% off · receive bonus coins equal to the base package"],
  ["충전하면 코인 2배 지급", "Get 2× coins when you top up"],
  ["결제 가격은 그대로, 기본 코인만큼 추가 코인을 드려요.", "Same price, with bonus coins equal to the package's base amount."],
  ["충전 상품 선택하기", "Choose a top-up package"],
  ["오픈기념 진행 중", "Opening special · ongoing"],
  ["총 지급 코인", "Total coins"],
  ["기본 코인", "Base coins"],
  ["같은 수량 추가", "Same amount added"],
  ["총 2배 지급", "2× coins credited"],
  ["총 지급 코인 2배", "2× total coins"],
  ["기본 코인과 같은 수량의 추가 코인 지급", "Base coins plus the same amount in bonus coins"],
  ["결제 금액", "Amount due"],
  ["할인 지급", "Discount bonus"],
  ["PayPal 충전", "PayPal top-up"],
  ["무료 코인 지급", "Free coin grant"],
  ["지급 코인", "Granted coins"],
  ["자막 작업 차감", "Subtitle usage deduction"],
  ["신용카드 결제 시 PayPal 규정에 따라 주소를 빠짐없이 입력해야 결제가 진행됩니다.", "For credit card payments, complete all address fields required by PayPal to proceed."],
  ["현재 이용 가능한 충전 상품이 없습니다.", "No top-up packages are currently available."],
  ["PayPal 가맹점 설정이 아직 완료되지 않았습니다.", "PayPal merchant setup is not complete yet."],
  ["환불 문의", "Refund inquiries"],
  ["로 문의 남겨주시면 시스템 확인 후 환불을 진행합니다.", " and we will review the system and process your refund."],
  ["관리자", "Admin"],
  ["비밀번호", "Password"],
  ["가입 계정", "Registered accounts"],
  ["목록 새로고침", "Refresh list"],
  ["계정 검색", "Search accounts"],
  ["이메일, 이름 또는 UID", "Email, name, or UID"],
  ["계정 목록을 불러오는 중입니다.", "Loading accounts…"],
  ["이전", "Previous"],
  ["다음 100명", "Next 100"],
  ["선택 계정에 코인 추가", "Add coins to selected account"],
  ["지급 코인", "Granted coins"],
  ["지급 사유", "Reason for grant"],
  ["예: 고객 문의 보상", "e.g. Customer support compensation"],
  ["코인 지급", "Grant coins"],
  ["PRODUCT DIRECTION", "PRODUCT DIRECTION"],
  ["제품 방향", "Product direction"],
  ["영상번역 및 자막", "Video translation and subtitles"],
  ["영상 자막 생성·번역은 Android APK에서만 제공합니다. 자막을 미리보기로 확인한 뒤 SRT로 저장할 수 있습니다.", "Video subtitle creation and translation are available only in the Android APK. Preview subtitles, then save them as SRT."],
  ["서비스 기능만 제공", "Translation tools only"],
  ["번역 AI는 사용자가 Gemini 등 공급자와 별도 계약하고, 본인이 등록한 API 키로 서비스를 이용합니다.", "Users arrange their own AI provider account, such as Gemini, and use the service with their registered API key."],
  ["서비스 비용 안내", "Service pricing"],
  ["번역 1분당 1코인이 차감됩니다. 가입 시 100코인을 무료 제공하며, 충전 상품은 US$2/100, US$10/600, US$100/8,000 기본 코인입니다.", "One coin is deducted per minute translated. New accounts receive 100 free coins. Base top-up packages are US$2 for 100 coins, US$10 for 600 coins, and US$100 for 8,000 coins."],
  ["오픈기념으로 기본 코인만큼 추가 코인을 할인 지급합니다.", "The opening special grants bonus coins equal to each package's base coins."],
  ["SUBIO · 영상 자막 번역", "SUBIO · Video subtitle translation"],
  ["주 메뉴", "Main menu"],
  ["Subio 홈", "Subio home"],
  ["번역 완료 · 코인 확인 필요", "Translation complete · coin confirmation required"],
  ["자막 생성 준비 중...", "Preparing subtitles…"],
  ["변환 중…", "Processing…"],
  ["변환 시작", "Start processing"],
  ["다시 변환", "Process again"],
  ["자막 있음", "Subtitles available"],
  ["목록에서 삭제", "Remove from list"],
  ["자막 언어 코드를 입력하세요 (예: ko, en, ja)", "Enter the subtitle language code (e.g. en, ko, ja)"],
  ["코인 내역을 불러오지 못했습니다:", "Could not load coin history:"],
  ["코인 내역을 불러오고 있습니다.", "Loading coin history…"],
  ["아직 코인 내역이 없습니다.", "No coin history yet."],
  ["처리", "Processed"],
  ["코인 차감 예정", "coins to be deducted"],
  ["코인 차감이 확정되었습니다. SRT를 다운로드할 수 있습니다.", "Coin deduction confirmed. You can download the SRT."],
  ["차감 완료", "Deduction complete"],
  ["선택됨", "Selected"],
  ["선택", "Select"],
  ["삭제", "Delete"],
  ["사용 가능", "Available"],
  ["키 필요", "Key required"],
  ["키 필요", "Key required"],
  ["키 목록을 불러오지 못했습니다:", "Could not load keys:"],
  ["공급자 키를 선택했습니다.", "Provider key selected."],
  ["공급자 키를 삭제했습니다.", "Provider key deleted."],
  ["PayPal 결제를 서버에서 확인하고 있습니다.", "Verifying PayPal payment on the server…"],
  ["PayPal 결제가 취소되었습니다. 코인은 지급되지 않았습니다.", "PayPal payment was canceled. No coins were credited."],
  ["PayPal 결제를 시작하지 못했습니다. 결제 설정과 네트워크를 확인해 주세요.", "Could not start PayPal payment. Check payment setup and your network."],
  ["PayPal 충전 설정을 확인하고 있습니다.", "Checking PayPal top-up settings…"],
  ["충전은 현재 사용할 수 없습니다.", "Top-ups are currently unavailable."],
  ["충전 정보를 불러오지 못했습니다.", "Could not load top-up information."],
  ["Google 로그인 확인 중…", "Checking Google sign-in…"],
  ["관리자 로그인이 필요합니다.", "Admin sign-in is required."],
  ["관리자 권한이 없습니다.", "You do not have admin access."],
  ["로그인을 사용할 수 없습니다.", "Sign-in is unavailable."],
  ["로그인 중…", "Signing in…"],
  ["로그인 완료", "Signed in successfully"],
  ["로그인에 실패했습니다.", "Sign-in failed."],
  ["지급 코인은 1~1,000,000 사이의 정수로 입력해 주세요.", "Enter a whole number of granted coins between 1 and 1,000,000."],
  ["지급 사유는 3~200자로 입력해 주세요.", "The grant reason must be 3–200 characters."],
  ["서버에서 계정 권한·잔액·원장을 확인하고 있습니다.", "Verifying account permissions, balance, and ledger on the server…"],
  ["변환 전에 Google 로그인이 필요합니다.", "Sign in with Google before processing."],
  ["Google 로그인 후 공급자별 AI 키를 등록해 주세요.", "Sign in with Google and register an AI key for each provider."],
  ["영상 변환을 시작하려면 먼저 Google 계정으로 로그인해 주세요.", "Sign in with your Google account to start video processing."],
  ["음성 공급자 키가 필요합니다.", "A speech provider key is required."],
  ["텍스트 번역 공급자 키가 필요합니다.", "A text translation provider key is required."],
  ["변환 언어를 선택해 주세요.", "Choose a target language."],
  ["코인이 부족합니다.", "Not enough coins."],
  ["충전 전까지 SRT 다운로드가 잠깁니다.", "SRT download stays locked until you top up."],
  ["코인 잔액 부족", "Insufficient coin balance"],
  ["자막 생성 준비 중...", "Preparing subtitles…"],
  ["영상에서 처리할 오디오를 추출하지 못했습니다.", "Could not extract audio to process from the video."],
  ["SRT 형식이 올바르지 않습니다.", "The SRT format is invalid."],
  ["음성 구간에서 올바른 SRT 타임코드를 받지 못했습니다.", "The audio segment returned an invalid SRT timestamp."],
  ["음성 구간의 SRT 타임코드를 합치지 못했습니다.", "Could not merge SRT timestamps from the audio segments."],
  ["자막 파일을 읽지 못했습니다:", "Could not read the subtitle file:"],
  ["자막 생성이 중단됐습니다. 다시 누르면 완료된 단계부터 이어집니다.", "Subtitle processing paused. Select resume to continue from completed steps."],
  ["자막 생성에 실패했습니다.", "Subtitle processing failed."],
  ["자막 파일을 추가했어요.", "Subtitle file added."],
  ["SRT 다운로드를 눌러 원하는 위치에 저장하세요.", "Select Download SRT to save the file where you want."],
  ["이 브라우저에서 재생할 수 없는 코덱일 수 있어요. MP4(H.264)로 변환해 다시 시도해 주세요. 웹페이지가 기기에 코덱을 설치할 수는 없습니다.", "This codec may not be supported by your browser. Convert the video to MP4 (H.264) and try again. A website cannot install codecs on your device."],
  ["음성 AI: ", "Speech AI: "],
  ["준비됨", "Ready"],
  ["공급자 선택을 저장하지 못했습니다:", "Could not save provider selection:"],
  ["웹·앱 공급자 설정을 동기화하지 못했습니다:", "Could not sync provider settings between web and app:"],
  ["다시 시도하면 같은 요청 ID로 중복 지급을 방지합니다:", "Retrying uses the same request ID to prevent duplicate grants:"],
  ["선택한 공급자별 API 사용료는 해당 키 소유자의 공급자 계정에 청구됩니다.", "Each provider bills API usage to the account that owns the selected key."],
  ["목록을 불러오지 못했습니다.", "Could not load the list."],
  ["음성 AI와 번역 AI는 별도로 선택합니다.", "Choose speech and translation AI separately."],
  ["개", "items"],
  ["잠깁니다", "is locked"],
  ["확인하세요", "please check"],
  ["다시 시도해 주세요", "please try again"],
  ["불러오지 못했습니다", "could not load"],
  ["실패했습니다", "failed"],
  ["저장했습니다", "saved"],
  ["삭제했습니다", "deleted"],
  ["선택해 주세요", "please select"],
  ["등록해 주세요", "please register"],
  ["완료", "Complete"],
  ["확인", "Confirm"],
  ["한국어", "한국어"],
  ["페이지", "Page"],
  ["명", "accounts"],
  ["건", "entries"],
  ["코인", "coins"],
  ["초", "sec"],
  ["분", "min"],
  ["시간", "hr"],
  ["언어 선택", "Language"]
];

const koreanToEnglish = [...translations].sort((left, right) => right[0].length - left[0].length);
const englishToKorean = translations
  .filter(([korean, english]) => korean !== english)
  .map(([korean, english]) => [english, korean])
  .sort((left, right) => right[0].length - left[0].length);

let language = readLanguage();

function readLanguage() {
  let savedLanguage = null;
  try {
    savedLanguage = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    savedLanguage = null;
  }
  const browserLanguages = window.navigator?.languages;
  const browserLocale = Array.isArray(browserLanguages) && browserLanguages.length
    ? browserLanguages[0]
    : window.navigator?.language;
  return resolveUiLanguage(savedLanguage, browserLocale);
}

export function resolveUiLanguage(savedLanguage, browserLocale) {
  if (savedLanguage === "ko" || savedLanguage === "en") return savedLanguage;
  return /^ko(?:[-_]|$)/i.test(String(browserLocale ?? "").trim()) ? "ko" : "en";
}

export function getUiLanguage() {
  return language;
}

export function translateUiText(value, targetLanguage = language) {
  let result = String(value ?? "");
  if (targetLanguage === "en") {
    let match = /^(.+) 계정에 ([\d,]+) 코인을 지급할까요\?\n사유: ([\s\S]*)$/.exec(result);
    if (match) return `Grant ${match[2]} coins to ${match[1]}?\nReason: ${match[3]}`;
    match = /^([\d,]+)페이지 · ([\d,]+)명$/.exec(result);
    if (match) return `Page ${match[1]} · ${match[2]} members`;
    match = /^([\d,]+) 코인 지급 완료( \(중복 요청은 한 번만 반영됨\))? · 새 잔액 ([\d,]+) 코인$/.exec(result);
    if (match) return `Granted ${match[1]} coins${match[2] ? " (duplicate request ignored)" : ""} · New balance ${match[3]} coins`;
    match = /^([\d,]+)건$/.exec(result);
    if (match) return `${match[1]} entries`;
    const selectedMember = result.split(" · ");
    if (selectedMember.length === 3 && /^현재 [\d,]+ 코인$/.test(selectedMember[2])) {
      return `${selectedMember[0]} · ${selectedMember[1]} · Balance ${selectedMember[2].match(/[\d,]+/)[0]} coins`;
    }
    match = /^([\d,]+) 코인 충전이 확인되었습니다\. PayPal 거래는 서버에서 검증됐습니다\.$/.exec(result);
    if (match) return `Confirmed top-up: ${match[1]} coins. PayPal transaction verified by the server.`;
    match = /^(.+)가 원본 음성 언어를 자동 감지합니다\.$/.exec(result);
    if (match) return `${match[1]} automatically detects the source language.`;
    match = /^(.+)가 원본 언어를 감지하고 (.+)가 SRT 대사를 번역합니다\.$/.exec(result);
    if (match) return `${match[1]} detects the source language; ${match[2]} translates SRT dialogue.`;
    match = /^수동 선택: (.+)\.$/.exec(result);
    if (match) return `Source language: ${match[1]}.`;
    match = /^(.+) 음성 자막을 생성하고 언어가 같아 번역 API 호출은 생략합니다\.$/.exec(result);
    if (match) return `Generate ${match[1]} speech subtitles; translation is skipped because the languages match.`;
    match = /^(.+)가 (.+)를 인식하고 (.+)가 (.+) 자막으로 번역합니다\.$/.exec(result);
    if (match) return `${match[1]} transcribes ${match[2]}; ${match[3]} translates the subtitles into ${match[4]}.`;
    match = /^(.+) 자동 감지: (.+)\.$/.exec(result);
    if (match) return `${match[1]} detected: ${match[2]}.`;
    match = /^(.+)가 이번 영상의 원본 언어를 자동 감지하는 중입니다\.$/.exec(result);
    if (match) return `${match[1]} is detecting the source language of this video.`;
    match = /^(.+) 음성 키를 계정에 추가하세요\.$/.exec(result);
    if (match) return `Add a ${match[1]} speech key to your account.`;
    match = /^(.+) 번역 키를 등록·선택한 뒤 다시 시도해 주세요\. 음성 인식 결과는 보관됩니다\.$/.exec(result);
    if (match) return `Register and select a ${match[1]} translation key, then try again. The transcription is saved.`;
    match = /^(.+) 음성 키를 계정에 등록하고 선택해 주세요\.$/.exec(result);
    if (match) return `Register and select a ${match[1]} speech key in your account.`;
    match = /^(.+) 번역 키를 계정에 등록하고 선택해 주세요\.$/.exec(result);
    if (match) return `Register and select a ${match[1]} translation key in your account.`;
    match = /^(.+) 자막 생성 완료 · 실제 처리 시간으로 계산한 코인 차감액을 확인해 주세요\.$/.exec(result);
    if (match) return `${match[1]} subtitles are ready · Review the coin deduction based on actual processing time.`;
    match = /^([\d,]+) 코인 차감이 확정됐어요\. 이제 SRT를 다운로드할 수 있습니다\.$/.exec(result);
    if (match) return `${match[1]}-coin deduction confirmed. You can now download the SRT.`;
    match = /^([\d,]+) 코인 차감 확정$/.exec(result);
    if (match) return `Confirm deduction of ${match[1]} coins`;
    match = /^(.+?) 처리 · ([\d,]+) 코인 차감 예정$/.exec(result);
    if (match) return `${match[1]} processed · ${match[2]} coins to deduct`;
    match = /^잔액 ([\d,]+) 코인 · ([\d,]+) 코인이 부족합니다\. 충전 전까지 SRT 다운로드가 잠깁니다\.$/.exec(result);
    if (match) return `Balance ${match[1]} coins · ${match[2]} more coins needed. Top up to unlock SRT download.`;
    match = /^오디오 준비 완료 · (\d+)개 구간 (.+) → (.+) 처리 중$/.exec(result);
    if (match) return `Audio ready · ${match[1]} segments · ${match[2]} → ${match[3]} in progress`;
    match = /^(.+) 음성 및 (.+) 번역 (\d+)\/(\d+)개 구간 완료$/.exec(result);
    if (match) return `${match[1]} speech + ${match[2]} translation · ${match[3]}/${match[4]} segments complete`;
    match = /^로컬 오디오 (\d+)개 구간 준비 완료$/.exec(result);
    if (match) return `Local audio ready · ${match[1]} segments`;
    match = /^(.+) 자막을 추가했어요\.$/.exec(result);
    if (match) return `${match[1]} subtitle added.`;
    match = /^대용량 영상 오디오 캡처 중 · 구간 (\d+) · (\d+)\/(\d+)초$/.exec(result);
    if (match) return `Capturing large-video audio · segment ${match[1]} · ${match[2]}/${match[3]} sec`;
    match = /^(\d+)개 자막 · 목록에서 언어를 선택하세요\.$/.exec(result);
    if (match) return `${match[1]} subtitles · Choose a language from the list.`;
    match = /^자막 없음 · (.+)로 원어 자막을 만들 수 있어요\.$/.exec(result);
    if (match) return `No subtitles · ${match[1]} can create source-language subtitles.`;
    match = /^(.+\.(?:mp4|m4v|mov|webm|avi|mkv|mpeg|mpg|wmv)) 선택$/i.exec(result);
    if (match) return `${match[1]} Select video`;
    match = /^(.+\.(?:srt|vtt)) 삭제$/i.exec(result);
    if (match) return `${match[1]} Remove subtitle`;
    match = /^SRT 다운로드: (.+)$/.exec(result);
    if (match) return `Download SRT: ${match[1]}`;
  }
  if (targetLanguage === "ko") {
    let match = /^Grant ([\d,]+) coins to (.+)\?\nReason: ([\s\S]*)$/.exec(result);
    if (match) return `${match[2]} 계정에 ${match[1]} 코인을 지급할까요?\n사유: ${match[3]}`;
    match = /^Page ([\d,]+) · ([\d,]+) members$/.exec(result);
    if (match) return `${match[1]}페이지 · ${match[2]}명`;
    match = /^Granted ([\d,]+) coins( \(duplicate request ignored\))? · New balance ([\d,]+) coins$/.exec(result);
    if (match) return `${match[1]} 코인 지급 완료${match[2] ? " (중복 요청은 한 번만 반영됨)" : ""} · 새 잔액 ${match[3]} 코인`;
    match = /^([\d,]+) entries$/.exec(result);
    if (match) return `${match[1]}건`;
    const selectedMember = result.split(" · ");
    if (selectedMember.length === 3 && /^Balance [\d,]+ coins$/.test(selectedMember[2])) {
      return `${selectedMember[0]} · ${selectedMember[1]} · 현재 ${selectedMember[2].match(/[\d,]+/)[0]} 코인`;
    }
    match = /^Confirmed top-up: ([\d,]+) coins\. PayPal transaction verified by the server\.$/.exec(result);
    if (match) return `${match[1]} 코인 충전이 확인되었습니다. PayPal 거래는 서버에서 검증됐습니다.`;
    match = /^(.+) automatically detects the source language\.$/.exec(result);
    if (match) return `${match[1]}가 원본 음성 언어를 자동 감지합니다.`;
    match = /^(.+) detects the source language; (.+) translates SRT dialogue\.$/.exec(result);
    if (match) return `${match[1]}가 원본 언어를 감지하고 ${match[2]}가 SRT 대사를 번역합니다.`;
    match = /^Source language: (.+)\.$/.exec(result);
    if (match) return `수동 선택: ${match[1]}.`;
    match = /^Generate (.+) speech subtitles; translation is skipped because the languages match\.$/.exec(result);
    if (match) return `${match[1]} 음성 자막을 생성하고 언어가 같아 번역 API 호출은 생략합니다.`;
    match = /^(.+) transcribes (.+); (.+) translates the subtitles into (.+)\.$/.exec(result);
    if (match) return `${match[1]}가 ${match[2]}를 인식하고 ${match[3]}가 ${match[4]} 자막으로 번역합니다.`;
    match = /^(.+) detected: (.+)\.$/.exec(result);
    if (match) return `${match[1]} 자동 감지: ${match[2]}.`;
    match = /^(.+) is detecting the source language of this video\.$/.exec(result);
    if (match) return `${match[1]}가 이번 영상의 원본 언어를 자동 감지하는 중입니다.`;
    match = /^Add a (.+) speech key to your account\.$/.exec(result);
    if (match) return `${match[1]} 음성 키를 계정에 추가하세요.`;
    match = /^Register and select a (.+) translation key, then try again\. The transcription is saved\.$/.exec(result);
    if (match) return `${match[1]} 번역 키를 등록·선택한 뒤 다시 시도해 주세요. 음성 인식 결과는 보관됩니다.`;
    match = /^Register and select a (.+) speech key in your account\.$/.exec(result);
    if (match) return `${match[1]} 음성 키를 계정에 등록하고 선택해 주세요.`;
    match = /^Register and select a (.+) translation key in your account\.$/.exec(result);
    if (match) return `${match[1]} 번역 키를 계정에 등록하고 선택해 주세요.`;
    match = /^(.+) subtitles are ready · Review the coin deduction based on actual processing time\.$/.exec(result);
    if (match) return `${match[1]} 자막 생성 완료 · 실제 처리 시간으로 계산한 코인 차감액을 확인해 주세요.`;
    match = /^([\d,]+)-coin deduction confirmed\. You can now download the SRT\.$/.exec(result);
    if (match) return `${match[1]} 코인 차감이 확정됐어요. 이제 SRT를 다운로드할 수 있습니다.`;
    match = /^Confirm deduction of ([\d,]+) coins$/.exec(result);
    if (match) return `${match[1]} 코인 차감 확정`;
    match = /^(.+) processed · ([\d,]+) coins to deduct$/.exec(result);
    if (match) return `${match[1]} 처리 · ${match[2]} 코인 차감 예정`;
    match = /^Balance ([\d,]+) coins · ([\d,]+) more coins needed\. Top up to unlock SRT download\.$/.exec(result);
    if (match) return `잔액 ${match[1]} 코인 · ${match[2]} 코인이 부족합니다. 충전 전까지 SRT 다운로드가 잠깁니다.`;
    match = /^Audio ready · (\d+) segments · (.+) → (.+) in progress$/.exec(result);
    if (match) return `오디오 준비 완료 · ${match[1]}개 구간 ${match[2]} → ${match[3]} 처리 중`;
    match = /^(.+) speech \+ (.+) translation · (\d+)\/(\d+) segments complete$/.exec(result);
    if (match) return `${match[1]} 음성 및 ${match[2]} 번역 ${match[3]}/${match[4]}개 구간 완료`;
    match = /^Local audio ready · (\d+) segments$/.exec(result);
    if (match) return `로컬 오디오 ${match[1]}개 구간 준비 완료`;
    match = /^(.+) subtitle added\.$/.exec(result);
    if (match) return `${match[1]} 자막을 추가했어요.`;
    match = /^Capturing large-video audio · segment (\d+) · (\d+)\/(\d+) sec$/.exec(result);
    if (match) return `대용량 영상 오디오 캡처 중 · 구간 ${match[1]} · ${match[2]}/${match[3]}초`;
    match = /^(\d+) subtitles · Choose a language from the list\.$/.exec(result);
    if (match) return `${match[1]}개 자막 · 목록에서 언어를 선택하세요.`;
    match = /^No subtitles · (.+) can create source-language subtitles\.$/.exec(result);
    if (match) return `자막 없음 · ${match[1]}로 원어 자막을 만들 수 있어요.`;
    match = /^(.+\.(?:mp4|m4v|mov|webm|avi|mkv|mpeg|mpg|wmv)) Select video$/i.exec(result);
    if (match) return `${match[1]} 선택`;
    match = /^(.+\.(?:srt|vtt)) Remove subtitle$/i.exec(result);
    if (match) return `${match[1]} 삭제`;
    match = /^Download SRT: (.+)$/.exec(result);
    if (match) return `SRT 다운로드: ${match[1]}`;
  }
  if (targetLanguage === "en" && /^\d+페이지$/.test(result)) return `Page ${result.match(/^\d+/)[0]}`;
  if (targetLanguage === "en" && /^\d+개$/.test(result)) return `${result.slice(0, -1)} videos`;
  if (targetLanguage === "ko" && /^Page\s+\d+$/.test(result)) return `${result.match(/\d+/)[0]}페이지`;
  if (targetLanguage === "ko" && /^\d+\s+videos$/.test(result)) return `${result.match(/^\d+/)[0]}개`;
  const rows = targetLanguage === "en" ? koreanToEnglish : englishToKorean;
  for (const [source, target] of rows) {
    if (targetLanguage === "ko" && ["min", "hr", "sec"].includes(source)) {
      result = result.replace(new RegExp(`\\b${source}\\b`, "gi"), target);
    } else {
      result = result.split(source).join(target);
    }
  }
  return result;
}

function shouldTranslateTextNode(node) {
  const parent = node.parentElement;
  if (!parent || parent.closest("script,style,textarea,input,audio,[data-no-translate]")) return false;
  if (parent.closest(".video-info strong,.active-video-name,.provider-credential-row strong,.admin-member-details")) return false;
  if (parent.closest(".credit-history-description span")) return false;
  return true;
}

function translateNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (!shouldTranslateTextNode(node)) return;
    const translated = translateUiText(node.nodeValue);
    if (translated !== node.nodeValue) node.nodeValue = translated;
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  const element = node;
  if (element.matches("script,style,audio,[data-no-translate]")) return;
  for (const attribute of ["aria-label", "title", "placeholder", "alt"]) {
    if (attribute === "aria-label" && element.matches(".video-select,.video-delete")) continue;
    const value = element.getAttribute(attribute);
    if (value) {
      const translated = translateUiText(value);
      if (translated !== value) element.setAttribute(attribute, translated);
    }
  }
  if (element.matches("input,textarea")) return;
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach(translateNode);
}

function applyLanguage() {
  language = readLanguage();
  document.documentElement.lang = language;
  const metadata = PAGE_METADATA[language] ?? PAGE_METADATA.ko;
  document.title = metadata.title;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = metadata.description;
  const socialTitle = document.querySelector('meta[property="og:title"]');
  if (socialTitle) socialTitle.content = metadata.title;
  const socialDescription = document.querySelector('meta[property="og:description"]');
  if (socialDescription) socialDescription.content = metadata.description;
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) twitterTitle.content = metadata.title;
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription) twitterDescription.content = metadata.description;
  const socialLocale = document.querySelector('meta[property="og:locale"]');
  if (socialLocale) socialLocale.content = language === "en" ? "en_US" : "ko_KR";
  const selector = document.querySelector("#language-select");
  if (selector) selector.value = language;
  translateNode(document.body);
  document.dispatchEvent(new CustomEvent("subio-language-change", { detail: { language } }));
}

function initializeLocalization() {
  const selector = document.querySelector("#language-select");
  selector?.addEventListener("change", () => {
    language = selector.value === "en" ? "en" : "ko";
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Keep the user's current selection for this session.
    }
    applyLanguage();
  });
  const originalAlert = window.alert.bind(window);
  const originalConfirm = window.confirm.bind(window);
  const originalPrompt = window.prompt.bind(window);
  window.alert = (message) => originalAlert(translateUiText(message));
  window.confirm = (message) => originalConfirm(translateUiText(message));
  window.prompt = (message, defaultValue) => originalPrompt(translateUiText(message), defaultValue);
  applyLanguage();
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "characterData") translateNode(record.target);
      else if (record.type === "attributes") translateNode(record.target);
      else record.addedNodes.forEach(translateNode);
    }
  });
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-label", "title", "placeholder", "alt"]
  });
  document.addEventListener("subio-language-change", () => translateNode(document.body));
}

initializeLocalization();