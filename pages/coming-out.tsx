import Link from "next/link";
import Layout from "../components/Layout";

export default function ComingOut() {
  return (
    <Layout title="Coming out | The Pride Guide" description="Gentle, practical help with coming out, and people in Madison to talk to.">
      <div className="band n-faith"><div className="page"><h1>Coming out, at your own pace</h1></div></div>
      <div className="page prose">
        <p className="lead">There's no deadline and no right way to do this. You can tell one person, everyone or nobody yet.</p>
        <h2>Before you tell someone</h2>
        <ul>
          <li><strong>Think about safety first.</strong> If you rely on someone for housing or money and you're not sure how they'll react, it's okay to wait until you have a backup plan.</li>
          <li><strong>Start with your safest person.</strong> That could be a friend, a cousin or a counselor.</li>
          <li><strong>Say who else knows.</strong> Tell them whether it's private, so they don't share it for you.</li>
          <li><strong>Pick the way that suits you.</strong> A text or a letter counts just as much as a conversation.</li>
        </ul>
        <h2>If someone comes out to you</h2>
        <ul>
          <li>Thank them for trusting you.</li>
          <li>Ask what name and pronouns to use, and with whom.</li>
          <li>Don't tell anyone else unless they say you can.</li>
        </ul>
        <h2>People to talk to</h2>
        <ul className="plain">
          <li><Link href="/place/gscc">Gender and Sexuality Campus Center</Link> <span>For UW–Madison students.</span></li>
          <li><a href="https://www.uhs.wisc.edu/mental-health/">UHS mental health</a> <span>Counseling for UW–Madison students.</span></li>
          <li><Link href="/place/teens-like-us">Teens Like Us</Link> <span>For ages 13–18.</span></li>
          <li><Link href="/place/outreach">OutReach</Link> <span>For everyone in Madison.</span></li>
          <li><a href="https://pflag.org/">PFLAG</a> <span>For parents, family and friends.</span></li>
          <li><Link href="/help">Crisis lines</Link> <span>If it went badly, or you need someone tonight.</span></li>
        </ul>
      </div>
    </Layout>
  );
}
