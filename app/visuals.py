from html import escape
from catalog import ROOT,FEATURED
import json

icons=json.loads((ROOT/'assets/icons.json').read_text())
def icon(k):
    w,h,path=icons[k]
    return f'<svg class="ico" width="16" height="16" viewBox="0 0 {w} {h}" aria-hidden="true" focusable="false"><path fill="currentColor" d="{path}"/></svg>'

GROUPS={
    "Prompts and inputs":"Terminal","Conversation and navigation":"Comments","Results and editing":"PenToSquare",
    "Delegation and permissions":"ShieldHalved","Evidence and trust":"FileLines","Feedback and recovery":"ArrowsRotate",
    "Data and consent":"Lock","Sign-in and security":"Key","Voice and multimodal interaction":"Microphone",
    "Progress and monitoring":"ChartLine","Agent coordination":"NetworkWired","Interface components":"TableCellsLarge",
    "Context and personalization":"Sliders","Operations and diagnostics":"GaugeHigh","Collaboration and knowledge":"Users",
    "Discovery and onboarding":"Compass","Shopping and payments":"CartShopping","Design system workflows":"Swatchbook",
    "Data visualization":"ChartColumn","Visual feedback":"Eye","Search and understanding":"MagnifyingGlass"
}
def logo():
    return '''<span class="mark" aria-hidden="true"><i></i><i></i><i></i></span>'''
# Static product sketches. Text equivalents accompany every illustration on its detail page.
sketches={
'UX044':('sky','Write a prompt, add a file or use the microphone, then send with the arrow.',
'''<div class="write">Summarize this report<span class="caret"></span></div><div class="row"><span class="round soft">@Plus</span><span class="push">@Microphone</span><span class="round solid">@ArrowUp</span></div>'''),
'UX176':('peach','Review the draft before choosing Decline or Approve.',
'''<b class="row"><em>@ShieldHalved</em> Send this email?</b><div class="sub">To Ava Chen &nbsp; · &nbsp; 1 attachment</div><div class="row"><span class="btn push">Decline</span><span class="btn solid">@Check Approve</span></div>'''),
'UX230':('mint','A small numbered reference follows the claim and leads to its source.',
'''<div class="quote">Travel by rail grew <strong>18%</strong> last year.&nbsp;<sup>1</sup></div><div class="line row"><span class="doc">@FileLines</span> Rail report &nbsp;·&nbsp; p. 14 <span class="push">@ArrowUpRightFromSquare</span></div>'''),
'UX100':('lilac','Read each line as the answer arrives. Stop generation at any time.',
'''<div class="row"><em>@WandMagicSparkles</em><b>Writing answer</b><span class="push">@CircleStop</span></div><p>The quickest route is by<span class="caret"></span></p><div class="rule"></div>'''),
'UX270':('butter','Optional sharing starts off and the Continue action stays available.',
'''<b>Privacy settings</b><div class="row"><span class="switch"></span>Share usage data</div><div class="row"><span class="push btn solid">Continue @ArrowRight</span></div>'''),
'UX277':('sea','Only the last four digits are visible. An eye control reveals the complete number.',
'''<b class="row">@Lock &nbsp;Account number</b><div class="field row">•••• &nbsp; •••• &nbsp; 4820 <span class="push">@Eye</span></div>'''),
'UX257':('peach','A timeout message gives a retry option without changing the request.',
'''<b class="row">@TriangleExclamation Request timed out</b><div class="sub">Your draft is still here.</div><span class="btn solid">@ArrowRotateRight Try again</span>'''),
'UX555':('sky','A colored outline shows which button will respond to the keyboard.',
'''<b>Save changes?</b><div class="row"><span class="btn">Cancel</span><span class="btn solid focused">Save draft</span></div>'''),
'UX508':('lilac','The previous and newly selected recipients appear together for review.',
'''<b>Recipient changed</b><div class="row"><s>Ava Chen</s> @ArrowRight <strong>Jay Park</strong></div><span class="btn solid">Review again</span>'''),
'UX166':('mint','Reading and editing have separate permission switches.',
'''<b>File permissions</b><div class="row">Read files <span class="switch on push"></span></div><div class="row">Edit files <span class="switch push"></span></div>'''),
'UX178':('butter','Grant access once or decline. No ongoing permission is requested.',
'''<b class="row">@Microphone Use microphone?</b><div class="sub">For this recording only</div><div class="row"><span class="btn">Decline</span><span class="btn solid">Allow once</span></div>'''),
'UX232':('sky','The source date, author and size of a study help readers weigh the claim.',
'''<b class="row">@BookOpen &nbsp;Study details</b><div class="row">A. Chen · 2025</div><div class="line row">@CircleInfo Small sample · 12 riders</div>'''),
'UX334':('lilac','Pause the recording or open an equivalent transcript.',
'''<div class="row"><span class="round solid">@Pause</span><i class="slider"></i> 1:20</div><div class="line row">@FileLines Read transcript</div>'''),
'UX341':('sea','A short pulse coincides with the visible Saved confirmation.',
'''<div class="row"><em>@CircleCheck</em><b>Changes saved</b></div><div class="wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>'''),
'UX283':('peach','A discouraged example bundles optional sharing with the Continue action.',
'''<b class="row">@TriangleExclamation Avoid this</b><div class="sub">Continuing enables sharing.</div><span class="btn">Continue</span>'''),
'UX319':('mint','An interruption pauses spoken output while preserving the current turn.',
'''<div class="row">@VolumeHigh <b>Speaking…</b><span class="push">@CirclePause</span></div><div class="line row">@Microphone You started talking</div>'''),
'UX448':('butter','One button pairs a recognizable download arrow with a specific action.',
'''<b>Project notes</b><div class="row"><span class="btn solid">@Download Download PDF</span></div>'''),
'UX521':('sky','A search term, clear control and result appear in the same context.',
'''<div class="row field">@MagnifyingGlass Annual<span class="caret"></span><span class="push">@Xmark</span></div><div class="row">@FileLines Annual report</div>'''),
'UX029':('mint','Dated groups let a reader resume a particular conversation.',
'''<b>Today</b><div class="row field">@Message Budget review</div><div class="row">@Comments Project ideas</div>'''),
'UX198':('lilac','A compact label and progress cue communicate background work.',
'''<div class="row">@ArrowsRotate <strong>Checking 3 files</strong></div><i class="slider"></i>'''),
'UX061':('sea','An image name and removal control appear next to the prompt.',
'''<div class="row field">@Image Hills.jpg <span class="push">@Xmark</span></div><div class="row">Describe this view <span class="round solid push">@ArrowUp</span></div>'''),
'UX053':('sky','Example requests offer starting points for an empty prompt.',
'''<b>Try a prompt</b><div class="row"><span class="btn">Write an outline</span></div><span class="btn">Compare two drafts</span>'''),
'UX183':('peach','A visible limit shows how many steps the agent may still take.',
'''<div class="row"><b>Step limit</b><strong class="push">6 of 10</strong></div><i class="slider"></i><div class="sub">Pause after 4 more steps</div>'''),
'UX285':('butter','Choose between a passkey and a familiar email sign-in.',
'''<b>Welcome back</b><div class="row"><span class="btn solid">@Key Use a passkey</span></div><span class="sub">Sign in with email</span>''')
}
def sketch(uid):
    import re
    color,caption,html=sketches[uid]
    body=re.sub('@([A-Za-z]+)',lambda m:icon(m.group(1)),html)
    return f'<div class="art {color} i{uid}" aria-hidden="true"><div class="mini">{body}</div></div>'
assert set(FEATURED) == set(sketches)
