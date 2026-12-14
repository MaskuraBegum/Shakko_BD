// Story scenes. m = Makoo, s = Shakko, c = cousin: [x, y, mood, look]
const STORY = [
  { bg:"class", text:"We were in the same class. I was sitting right in front of you.", m:[80,120,"smile",-6], s:[215,110,"smile",-3], c:[282,110,"smile",-3] },
  { bg:"class", text:"I turned back and asked for an eraser. Your cousin said no.", say:["Do you have eraser?","No."], m:[100,120,"smile",6], s:[215,110,"smile",-4], c:[282,110,"smile",-6] },
  { bg:"class", text:"A while later I turned back again. No sharpener either… and you both burst out laughing at how I said it.", say:["Do you have katar?","No! 😂"], m:[100,120,"wow",6], s:[215,110,"laugh",-4], c:[282,110,"laugh",-6] },
  { bg:"dream", text:"My first impression: she is so beautiful, her hair is like my dream, and she is so quiet and polite. I wanted to pat your head.", m:[75,125,"wow",6], s:[210,105,"smile",0] },
  { bg:"window", pink:true, text:"Long after, in class 9, in our same pink uniform, I saw you by the window, looking at the sky, looking sad.", m:[55,130,"smile",6], s:[215,108,"sad",6] },
  { bg:"class", pink:true, text:"We talked. We sat together the next day, and the next. We started vibing, our minds matched, and you became precious to me.", m:[125,115,"laugh",5], s:[200,115,"laugh",-5] },
  { bg:"rain", pink:true, text:"Then came a fight, because of my stupidity. I hurt you so much that I was too ashamed to even talk to you.", m:[55,125,"sad",-6], s:[268,120,"sad",6] },
  { bg:"party", pink:true, say:["","Happy birthday!"], text:"Almost two months later, on my birthday, you wished me face to face. I was so overwhelmed, so happy.", m:[105,120,"wow",6], s:[215,115,"smile",-6] },
  { bg:"grad", text:"We made up, and time flew. One day we graduated from high school together, two girls with big dreams.", m:[112,122,"laugh",4], s:[208,122,"laugh",-4] },
  { bg:"morning", text:"Different colleges couldn't stop you. You chose the early morning English batch just to meet me. We had so little time, but you made room for me in yours.", m:[105,120,"wow",6], s:[215,115,"smile",-6] },
  { bg:"snap", say:["Snap! 📸","Snap back! 🤪"], text:"Then I stepped into the social media world for the first time, with Snapchat, to talk to you. We sent each other so many snaps, and it was so much fun. 👻", m:[55,125,"laugh",5], s:[265,120,"laugh",-5] },
  { bg:"cities", text:"Then we left for different cities, chasing our dreams. The map put distance between us, but our hearts never moved.", m:[50,135,"smile",6], s:[270,135,"smile",-6] },
  { bg:"journey", text:"We were living different journeys: different universities in different cities, exploring different food with new friends. But our hearts stayed connected, like a thick rope that never breaks. 🤍", m:[95,112,"laugh",4], s:[225,112,"laugh",-4] },
  { bg:"call", say:["Shundri shackchunni! 👻","Potatu! 🥔"], text:"And still we're together: roasting each other, video calling, and flooding each other with reels. My favourite kind of forever.", m:[84,130,"laugh",4], s:[236,130,"laugh",-4] },
  { bg:"dream", text:"I'm so grateful Allah didn't let our friendship crack. When I talk to you, I feel your love and respect. You show me my worth. You are very, very close to my heart. 🤍", m:[125,115,"laugh",4], s:[195,115,"laugh",-4] },
  { bg:"forever", pink:true, text:"Shakko, remember this: I trust you with my whole heart. I love you, not only on birthdays but on every ordinary day. Whatever dream you chase, I'm behind you, cheering the loudest. And when life feels heavy, you never have to carry it alone. Happy birthday, my shundri shackchunni. 🤍 Your potatu, Makoo", m:[136,128,"laugh",4], s:[186,126,"laugh",-4] },
];
const SKY = { class:"#ffeac2", dream:"#e8dcff", window:"#ffd9b3", rain:"#8d93ad", party:"#ffe08a", grad:"#cdeef0", morning:"#ffd6a0", cities:"#3b2a6e", snap:"#fff3a6", journey:"#ffe4ee", call:"#e8dcff", forever:"#4b2a6e" };

export { STORY, SKY };