(() => {
  const publicGame="https://tianmingkanae.github.io/corner-quest/";
  const api="https://corner-quest-party.violetalder32.chatgpt.site";
  const remote=location.origin===new URL(publicGame).origin && location.pathname.startsWith(new URL(publicGame).pathname);
  window.CQNetwork={
    publicGame,
    async request(path,options={}){
      if(!remote)return fetch(path,options);
      const account=path.startsWith("/api/account/"),headers=new Headers(options.headers);
      if(account){
        const session=sessionStorage.getItem("cq-account-session");
        if(session)headers.set("Authorization","Bearer "+session);
      }
      const response=await fetch(api+path,{...options,headers,credentials:"omit"});
      if(account && response.ok){
        const token=response.headers.get("X-CQ-Session");
        if(token==="clear")sessionStorage.removeItem("cq-account-session");
        else if(token)sessionStorage.setItem("cq-account-session",token);
      }
      return response;
    }
  };
})();
