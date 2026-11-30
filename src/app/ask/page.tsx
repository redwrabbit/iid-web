import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import AskThread, { type Question, type MessageReply } from "./AskThread";
import AdminInboxChat, { type AdminQuestion } from "./AdminInboxChat";
import SiteBottomBar from "@/components/site/SiteBottomBar";

const SAMPLE_QUESTIONS = [
  "스타트업인데 인사 담당자가 없어요. 어디서부터 시작해야 할까요?",
  "구조조정을 해야 할 것 같은데, 어떻게 접근해야 하나요?",
  "성과 평가 기준이 없어서 늘 뒷말이 나와요. 어떻게 잡아야 할까요?",
];

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

export default async function AskPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    // next/navigation의 redirect()는 HTTP 3xx로 응답을 끊어버려서, 그 경우 메타태그(og:image 등)가
    // 전혀 전달되지 않아 카카오톡/슬랙 같은 링크 미리보기 봇이 썸네일을 못 가져옵니다.
    // 그래서 리다이렉트 대신 이 자리에서 바로 로그인 안내를 보여줍니다.
    return (
      <div className="site-root site-flex">
        <div className="gate">
          <div className="gate__inner">
            <Image src="/iid-character.png" alt="이드(iid) 캐릭터" width={240} height={240} className="gate__mascot" />
            <p className="gate__bubble">궁금한 게 있으면 편하게 물어보세요. 로그인하면 바로 질문할 수 있어요.</p>
            <ol className="gate__steps">
              <li><span>1</span>로그인 후 질문을 남겨요</li>
              <li><span>2</span>이드가 직접 확인하고 답해요</li>
            </ol>
            <Link href="/login" className="go go--orange">
              로그인 / 가입
            </Link>
            <p className="gate__samples-label">이런 질문은 어떠세요?</p>
            <ul className="gate__samples">
              {SAMPLE_QUESTIONS.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </div>
        <SiteBottomBar />
      </div>
    );
  }

  if (user.email === ADMIN_EMAIL) {
    const [{ data: questions }, { data: profiles }, { data: replies }] = await Promise.all([
      supabase
        .from("questions")
        .select("id, user_id, question, answer, answered_at, created_at, attachments, question_reaction, answer_reaction")
        .order("created_at", { ascending: true }),
      supabase.from("profiles").select("id, email, name, company, role"),
      supabase
        .from("message_replies")
        .select("id, question_id, field, sender, text, attachments, created_at")
        .order("created_at", { ascending: true }),
    ]);
    return (
      <AdminInboxChat
        initialQuestions={(questions as AdminQuestion[]) || []}
        initialReplies={(replies as MessageReply[]) || []}
        profiles={profiles || []}
      />
    );
  }

  const [{ data: questions }, { data: profile }, { data: replies }] = await Promise.all([
    supabase
      .from("questions")
      .select("id, question, answer, answered_at, created_at, attachments, question_reaction, answer_reaction")
      .order("created_at", { ascending: true }),
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    supabase
      .from("message_replies")
      .select("id, question_id, field, sender, text, attachments, created_at")
      .order("created_at", { ascending: true }),
  ]);

  return (
    <AskThread
      initialQuestions={(questions as Question[]) || []}
      initialReplies={(replies as MessageReply[]) || []}
      userId={user.id}
      notifyEmail={profile?.notify_email !== false}
    />
  );
}
