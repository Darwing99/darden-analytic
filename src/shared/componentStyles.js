export const componentStyles = `
  .da-header{position:sticky;top:0;z-index:100;background:rgba(11,15,20,0.85);backdrop-filter:blur(10px);border-bottom:1px solid var(--line);}
  .da-nav{display:flex;align-items:center;justify-content:space-between;padding:18px 28px;max-width:1120px;margin:0 auto;}
  .da-logo{display:flex;align-items:center;gap:10px;font-family:'Space Grotesk';font-weight:700;font-size:1.05rem;}
  .da-logo-mark{width:26px;height:26px;position:relative;}
  .da-logo-mark span{position:absolute;width:8px;height:8px;border-radius:2px;}
  .da-n1{background:var(--blue);top:2px;left:2px;}
  .da-n2{background:var(--teal);top:2px;right:2px;}
  .da-n3{background:var(--amber);bottom:2px;left:9px;}
  .da-navlinks{display:flex;gap:32px;font-size:0.92rem;color:var(--muted);}
  .da-navlinks a:hover{color:var(--teal);transition:color .2s ease;}

  .da-btn-primary{background:var(--teal);color:#04110F;padding:9px 18px;border-radius:6px;font-weight:600;font-size:0.88rem;transition:transform .15s ease,background .15s ease,box-shadow .15s ease;display:inline-block;border:none;cursor:pointer;}
  .da-btn-primary:hover{background:#6EE0D5;transform:translateY(-2px);box-shadow:0 8px 16px rgba(79,209,197,0.2);}
  .da-btn-ghost{border:1px solid var(--line);color:var(--text);padding:13px 26px;border-radius:6px;font-weight:500;font-size:0.95rem;display:inline-block;transition:border-color .15s ease,color .15s ease,background .15s ease;}
  .da-btn-ghost:hover{border-color:var(--teal);color:var(--teal);background:rgba(79,209,197,0.05);}

  .da-hero{padding:96px 0 60px;position:relative;}
  .da-eyebrow{display:inline-flex;align-items:center;gap:8px;color:var(--teal);font-size:0.8rem;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:20px;animation:fadeInDown 0.6s ease;}
  .da-eyebrow::before{content:'';width:6px;height:6px;background:var(--teal);border-radius:50%;display:inline-block;}
  .da-hero h1{font-size:clamp(2.2rem,5vw,3.6rem);line-height:1.08;max-width:820px;margin-bottom:22px;animation:fadeInUp 0.8s ease 0.1s both;}
  .da-hero h1 em{font-style:normal;color:var(--teal);}
  .da-hero p.da-lead{font-size:1.12rem;color:var(--muted);max-width:600px;margin-bottom:34px;animation:fadeInUp 0.8s ease 0.2s both;}
  .da-hero-actions{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:64px;animation:fadeInUp 0.8s ease 0.3s both;}

  .da-pipeline{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:32px 24px 26px;overflow-x:auto;animation:fadeInUp 0.8s ease 0.4s both;}
  .da-pipeline-label{font-size:0.72rem;color:var(--muted);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:18px;}
  .da-pipe-row{display:flex;align-items:center;min-width:640px;}
  .da-node{display:flex;flex-direction:column;align-items:center;gap:10px;flex-shrink:0;width:130px;text-align:center;}
  .da-node-box{width:52px;height:52px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono';font-size:0.7rem;font-weight:600;border:1px solid;animation:daPulse 3.2s ease-in-out infinite;}
  .da-n-blue{background:rgba(91,157,249,0.12);border-color:var(--blue);color:var(--blue);}
  .da-n-teal{background:rgba(79,209,197,0.12);border-color:var(--teal);color:var(--teal);}
  .da-n-amber{background:rgba(245,166,35,0.12);border-color:var(--amber);color:var(--amber);}
  .da-n-violet{background:rgba(177,140,255,0.12);border-color:var(--violet);color:var(--violet);}
  .da-node-name{font-size:0.78rem;color:var(--muted);}
  .da-connector{flex:1;height:2px;background:linear-gradient(90deg,var(--line),var(--line) 50%,transparent 50%);background-size:10px 2px;min-width:24px;position:relative;top:-19px;}

  .da-section{padding:88px 0;}
  .da-section.da-alt{background:var(--surface);border-top:1px solid var(--line);border-bottom:1px solid var(--line);}
  .da-sec-head{max-width:600px;margin-bottom:52px;}
  .da-sec-tag{color:var(--teal);font-family:'JetBrains Mono';font-size:0.8rem;margin-bottom:10px;display:block;}
  .da-sec-head h2{font-size:clamp(1.6rem,3.5vw,2.3rem);}
  .da-sec-head p{color:var(--muted);margin-top:14px;font-size:1.02rem;}

  .da-stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:24px;margin-bottom:60px;}
  .da-stat-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:28px;text-align:center;transition:transform .2s ease,border-color .2s ease;}
  .da-stat-card:hover{transform:translateY(-4px);border-color:var(--teal);}
  .da-stat-num{font-size:2.4rem;font-weight:700;color:var(--teal);margin-bottom:8px;}
  .da-stat-label{font-size:0.9rem;color:var(--muted);}

  .da-services-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px;}
  .da-svc-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow:hidden;transition:transform .18s ease,border-color .18s ease;}
  .da-svc-card:hover{transform:translateY(-3px);border-color:var(--teal);}
  .da-svc-top{height:5px;}
  .da-c-blue{background:var(--blue);} .da-c-teal{background:var(--teal);} .da-c-amber{background:var(--amber);} .da-c-violet{background:var(--violet);}
  .da-svc-body{padding:26px 24px 28px;}
  .da-svc-tag{font-family:'JetBrains Mono';font-size:0.7rem;color:var(--muted);text-transform:uppercase;letter-spacing:0.08em;}
  .da-svc-body h3{font-size:1.12rem;margin:10px 0 10px;}
  .da-svc-body p{color:var(--muted);font-size:0.92rem;}

  .da-tech-stack{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;}
  .da-tech-item{background:rgba(79,209,197,0.1);border:1px solid rgba(79,209,197,0.2);padding:8px 16px;border-radius:6px;font-size:0.85rem;color:var(--teal);transition:all .2s ease;}
  .da-tech-item:hover{background:rgba(79,209,197,0.2);border-color:var(--teal);}

  .da-portfolio-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;}
  .da-project-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow:hidden;transition:transform .2s ease,border-color .2s ease;}
  .da-project-card:hover{transform:translateY(-4px);border-color:var(--teal);}
  .da-project-thumb{height:160px;background:linear-gradient(135deg,#182230,#0B0F14);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;}
  .da-project-thumb svg{opacity:0.6;}
  .da-project-body{padding:24px;}
  .da-project-type{font-family:'JetBrains Mono';font-size:0.7rem;color:var(--teal);text-transform:uppercase;margin-bottom:8px;}
  .da-project-title{font-size:1.1rem;margin-bottom:10px;color:var(--text);}
  .da-project-desc{font-size:0.9rem;color:var(--muted);margin-bottom:14px;}
  .da-project-tags{display:flex;gap:8px;flex-wrap:wrap;}
  .da-tag{background:rgba(79,209,197,0.1);color:var(--teal);padding:4px 10px;border-radius:4px;font-size:0.75rem;}

  .da-testimonials-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;}
  .da-testimonial-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:28px;transition:transform .2s ease;}
  .da-testimonial-card:hover{transform:translateY(-3px);}
  .da-testimonial-text{font-size:0.95rem;color:var(--muted);margin-bottom:20px;font-style:italic;}
  .da-testimonial-author{display:flex;gap:12px;align-items:center;}
  .da-testimonial-avatar{width:44px;height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;}
  .da-testimonial-info h4{font-size:0.95rem;margin-bottom:2px;}
  .da-testimonial-info span{font-size:0.8rem;color:var(--muted);}

  .da-about-grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start;}
  @media(max-width:800px){.da-about-grid{grid-template-columns:1fr;}}
  .da-about-col h3{font-size:1.05rem;color:var(--teal);margin-bottom:10px;}
  .da-about-col p{color:var(--muted);margin-bottom:26px;font-size:0.98rem;}
  .da-team-row{display:flex;gap:16px;margin-top:8px;flex-wrap:wrap;}
  .da-team-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:18px;width:150px;transition:transform .2s ease;}
  .da-team-card:hover{transform:translateY(-3px);}
  .da-avatar{width:38px;height:38px;border-radius:8px;margin-bottom:12px;display:flex;align-items:center;justify-content:center;font-family:'Space Grotesk';font-weight:700;font-size:0.85rem;}
  .da-team-card h4{font-size:0.9rem;margin-bottom:3px;}
  .da-team-card span{font-size:0.76rem;color:var(--muted);}

  .da-blog-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;}
  .da-blog-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow:hidden;transition:border-color .18s ease,transform .2s ease;}
  .da-blog-card:hover{border-color:var(--teal);transform:translateY(-3px);}
  .da-blog-thumb{height:130px;position:relative;overflow:hidden;background:linear-gradient(135deg,#182230,#0B0F14);}
  .da-blog-thumb svg{width:100%;height:100%;}
  .da-blog-body{padding:22px 22px 26px;}
  .da-blog-date{font-family:'JetBrains Mono';font-size:0.72rem;color:var(--teal);}
  .da-blog-body h3{font-size:1.05rem;margin:10px 0 10px;}
  .da-blog-body p{color:var(--muted);font-size:0.9rem;margin-bottom:14px;}
  .da-blog-link{font-size:0.85rem;color:var(--teal);font-weight:500;}

  .da-contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;}
  @media(max-width:800px){.da-contact-grid{grid-template-columns:1fr;}}
  .da-field{margin-bottom:20px;}
  .da-field label{display:block;font-size:0.82rem;color:var(--muted);margin-bottom:8px;font-family:'JetBrains Mono';}
  .da-field input,.da-field textarea,.da-field select{width:100%;background:var(--surface-2);border:1px solid var(--line);border-radius:6px;padding:12px 14px;color:var(--text);font-family:'Inter';font-size:0.95rem;transition:border-color .2s ease;}
  .da-field input:focus,.da-field textarea:focus,.da-field select:focus{border-color:var(--teal);outline:none;}
  .da-field textarea{resize:vertical;min-height:110px;}
  .da-form-status{margin-top:14px;font-size:0.88rem;color:var(--teal);animation:fadeInUp 0.3s ease;}
  .da-contact-info-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:28px;}
  .da-contact-info-card h3{font-size:1.05rem;margin-bottom:18px;}
  .da-info-row{display:flex;gap:12px;margin-bottom:16px;font-size:0.92rem;color:var(--muted);}
  .da-info-row b{color:var(--text);font-weight:500;display:block;font-size:0.82rem;font-family:'JetBrains Mono';margin-bottom:2px;}

  .da-footer{border-top:1px solid var(--line);padding:48px 0;color:var(--muted);font-size:0.85rem;}
  .da-footer-row{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;margin-bottom:28px;}
  .da-footer-section{display:flex;flex-direction:column;gap:8px;}
  .da-footer-title{color:var(--text);font-weight:600;margin-bottom:12px;}
  .da-footer-links a{color:var(--muted);transition:color .2s ease;}
  .da-footer-links a:hover{color:var(--teal);}
  .da-social-links{display:flex;gap:12px;}
  .da-social-link{width:36px;height:36px;border:1px solid var(--line);border-radius:6px;display:flex;align-items:center;justify-content:center;transition:all .2s ease;}
  .da-social-link:hover{border-color:var(--teal);color:var(--teal);}

  @media(max-width:720px){
    .da-navlinks{display:none;}
    .da-portfolio-grid{grid-template-columns:1fr;}
    .da-testimonials-grid{grid-template-columns:1fr;}
  }
`;
