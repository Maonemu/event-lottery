EVENT LOTTERY v1.6.2 UI Renewal Edition (2026-12-16)

7画面に分割：ダッシュボード、開催管理、応募者管理、キャスト管理、抽選、抽選結果、設定。
開催管理の機能設定から必要な機能のみONにします。指名時はCSV登録前にキャスト管理で出演者と枠を設定してください。抽選・暗号化・保存データ形式は従来のままです。
既存のバックアップを保存してから更新し、テスト用データで動作確認してください。

EVENT LOTTERY v1.6.1 Cast Matching Edition

更新：任意の暗号化、暗号化バックアップ、自動ロック、全開催一括削除、期限管理、集計CSV、抽選レポート。旧版の保存キーを維持。更新前にバックアップを保存し、暗号化後は旧版へ戻さない。security.html を参照。独立監査・法的認証は未実施。

# EVENT LOTTERY — v1.6.1 Cast Matching Edition

![EVENT LOTTERY](brand-logo.png)

VRChatの無料イベント向け応募者・優遇抽選管理ツール。非公式・無料・ログイン不要。

- [利用する](https://maonemu.github.io/event-lottery/)
- [操作ガイド](https://maonemu.github.io/event-lottery/guide.html)
- [利用規約](https://maonemu.github.io/event-lottery/terms.html)
- [プライバシーポリシー](https://maonemu.github.io/event-lottery/privacy.html)
- [問い合わせ：capricornus🐇](https://capricornus.booth.pm/)

データはブラウザ内に保存されます。定期的にバックアップしてください。実際の応募CSVやバックアップは公開しないでください。

任意のX応募条件：イベント別ON/OFF、開催別フォロー・リポスト条件、手動確認・必須条件・優遇抽選。X API不要。

## v1.6 複数日程一括抽選
第1希望優先、重複当選防止、日程別キャスト登録・重複警告。詳細は guide.html。


## v1.6.1 指名抽選
イベント設定で指名抽選ON（初期OFF）。新規1〜30日キャンペーンを作成。登録済みの空開催も変換可能。日程ごとの出演名・定員を設定し、第1・第2希望キャスト、希望外参加同意をCSVに含めます。通常抽選・複数日程抽選は変更なし。優先順位は操作ガイドを参照。固定・手動変更・入れ替え・欠勤再割当・補欠繰り上げは未確定時のみ。暗号化とバックアップには指名情報も含まれます。確定後の編集には全日程確定解除が必要。旧版に戻す前に必ず平文または暗号化バックアップを保管してください。
