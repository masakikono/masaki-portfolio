"use client";
import Link from "next/link";
import {useLanguage} from "@/context/LanguageContext";
export default function Privacy(){
 const {lang}=useLanguage(),t=(j:string,e:string)=>lang==="ja"?j:e;
 return <main className="bg-[#050a15] text-white min-h-screen px-5 pt-28 pb-24"><div className="max-w-3xl mx-auto space-y-6">
 <Link href="/members" className="text-[#daa520] underline">{t("マイジャーナルに戻る","Back to my journal")}</Link>
 <h1 className="text-3xl md:text-4xl font-light">{t("プライバシーとデータの取り扱い","Privacy and data handling")}</h1>
 <p>{t("STORK COFFEEのツールは会員登録せずに利用できます。記録のクラウド保存にはGoogle認証を使用します。","STORK COFFEE tools are available without membership. Cloud journal storage uses Google sign-in.")}</p>
 <h2 className="text-xl text-[#daa520]">{t("取得する情報と目的","Data and purposes")}</h2>
 <p>{t("Google認証によるアカウント識別情報・メールアドレス等の基本プロフィール、保存を選択したコーヒー記録、および任意のメール配信設定を、本人確認、記録管理、購読管理に使用します。Googleのパスワードは取得・保存しません。","Basic profile information, including account identifiers and email from Google sign-in, journal records you choose to save, and optional mailing preferences are used for authentication, record management and subscription management. We do not collect or store Google passwords.")}</p>
 <h2 className="text-xl text-[#daa520]">{t("外部サービスと保存","Service providers and storage")}</h2>
 <p>{t("Google、Supabase（データベースは東京リージョン）、Cloudflareを利用します。認証・配信インフラでは必要な情報や運用ログが国外で処理される場合があります。端末の記録は明示的に保存を選択するまで送信しません。","We use Google, Supabase (database in Tokyo), and Cloudflare. Required information and operational logs may be processed outside Japan by their authentication and hosting infrastructure. Local journal entries are not uploaded unless you choose to save them.")}</p>
 <h2 className="text-xl text-[#daa520]">{t("購読・削除・お問い合わせ","Subscriptions, deletion and contact")}</h2>
 <p>{t("ニュース・商品情報の配信は任意で、会員登録とは別に同意を求めます。配信はまだ開始していません。マイジャーナルで購読解除、記録の取得・削除、アカウント削除を行えます。アカウント削除で当サービスの保存記録と購読設定を削除します。端末内の記録は別に管理してください。","News and product emails require separate opt-in, and sending has not started. You can unsubscribe, export or delete records, and delete your account from My journal. Account deletion removes your saved journal records and preferences from the service. Manage any local copies separately.")}</p>
 <p>{t("データの取り扱いに関するご質問はお問い合わせからご連絡ください。","Contact us if you have questions about your data.")} <Link href="/contact" className="text-[#daa520] underline">{t("お問い合わせ","Contact")}</Link></p>
 </div></main>
}
