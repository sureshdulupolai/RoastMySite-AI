import { simulateLatency } from './axios';
import { reportApi } from './reportApi';

export const compareApi = {
  compareWebsites: async (urlA, urlB) => {
    await simulateLatency(3000); // 3 seconds latency to show comparison radar loading
    
    const reportA = await reportApi.getReportByUrl(urlA);
    const reportB = await reportApi.getReportByUrl(urlB);

    const scoreDiff = Math.abs(reportA.score - reportB.score);
    let winner = "";
    let commentary = "";

    if (reportA.score > reportB.score) {
      winner = urlA;
      commentary = `Wow, ${urlA} wins by a comfortable margin of ${scoreDiff} points! ${urlB} is basically crying in a corner and needs serious emotional support. 😭`;
    } else if (reportB.score > reportA.score) {
      winner = urlB;
      commentary = `Double standard! ${urlB} crushed ${urlA} by ${scoreDiff} points! ${urlA}'s layout looks like a CSS playground built by a toddler, while ${urlB} actually resembles a real website. 😭`;
    } else {
      winner = "Tie";
      commentary = "It's a dead heat! Both websites are equally confusing. You should both hire a designer immediately. 😭";
    }

    return {
      siteA: reportA,
      siteB: reportB,
      scoreDifference: scoreDiff,
      winner,
      commentary
    };
  }
};
