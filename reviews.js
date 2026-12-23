(() => {
  const URL="https://appabnyalsnlqytnklzr.supabase.co", KEY="sb_publishable_GUeyao4IsHv8G25Pfnx8nQ_bTDfah9N";
  const byId=id=>document.getElementById(id);
  const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const stars=n=>"★".repeat(Number(n)||0)+"☆".repeat(5-(Number(n)||0));
  const date=v=>new Date(v).toLocaleDateString("ar-EG",{year:"numeric",month:"long",day:"numeric"});
  let sb=null, adminMounted=false;
  function db(){if(!sb&&window.supabase?.createClient)sb=window.supabase.createClient(URL,KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});return sb;}
  function style(){
    if(byId("pmReviewsCss"))return;
    const css=[
      "#pmReviews{max-width:1050px;margin:22px auto 40px;padding:25px;border:1px solid #39245c;border-radius:24px;background:linear-gradient(145deg,#17102b,#0c0a17);color:#fff}",
      "#pmReviews h2{font-size:25px;margin:0 0 5px}#pmReviews .pm-muted{color:#aaa4bd;font-size:13px}",
      ".pm-review-summary{display:flex;align-items:center;gap:13px;flex-wrap:wrap;margin:18px 0}.pm-review-average{font-size:32px;font-weight:900}",
      ".pm-stars{color:#f4c64e;letter-spacing:2px;font-size:19px;direction:ltr;display:inline-block}",
      ".pm-review-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}",
      ".pm-review-card,.pm-admin-review{padding:16px;border:1px solid #ffffff18;border-radius:16px;background:#ffffff08;min-width:0}",
      ".pm-review-head{display:flex;justify-content:space-between;gap:8px;align-items:center}.pm-review-name{font-weight:800}.pm-review-date{font-size:11px;color:#9c96ae}",
      ".pm-review-text{white-space:pre-wrap;line-height:1.8;margin:10px 0;color:#e5e0ef;font-size:14px}.pm-review-photo{display:block;max-width:100%;max-height:220px;object-fit:contain;border-radius:12px;margin-top:10px}",
      ".pm-verified{display:inline-block;margin-right:7px;padding:3px 8px;border-radius:30px;background:#163a2e;color:#8ee8b9;font-size:10px}",
      ".pm-review-form{margin-top:24px;padding-top:20px;border-top:1px solid #ffffff18;display:grid;grid-template-columns:1fr 1fr;gap:10px}.pm-review-form h3{grid-column:1/-1;margin:0;font-size:19px}",
      ".pm-review-form label{display:block;color:#d4cce5;font-size:12px;margin-bottom:5px}.pm-review-form input,.pm-review-form textarea,.pm-review-form select,#pmAdminReviews input,#pmAdminReviews textarea,#pmAdminReviews select{width:100%;padding:11px;border:1px solid #403653;border-radius:10px;background:#0b0a15;color:#fff;font:inherit}",
      ".pm-review-form textarea,#pmAdminReviews textarea{min-height:95px;resize:vertical}.pm-review-form .wide{grid-column:1/-1}",
      ".pm-review-form button,#pmAdminReviews button{border:0;border-radius:10px;padding:10px 14px;background:linear-gradient(110deg,#9d4dff,#347cff);color:#fff;font:inherit;font-weight:800;cursor:pointer}",
      ".pm-review-message{grid-column:1/-1;color:#a8e7c4;font-size:12px;min-height:20px}.pm-empty{padding:18px;border:1px dashed #514365;border-radius:14px;color:#aaa4bd;text-align:center;grid-column:1/-1}",
      "#pmAdminReviews{margin-top:18px}#pmAdminReviews .pm-admin-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}#pmAdminReviews form{display:grid;gap:8px}",
      ".pm-admin-review{margin:10px 0;background:#111421}.pm-admin-review .actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}.pm-admin-review button{padding:7px 10px;font-size:12px}.pm-admin-review button.secondary{background:#252a3e}.pm-admin-review button.danger{background:#592333}#pmAdminReviews input[type=checkbox]{width:auto;padding:0;vertical-align:middle;margin-left:6px}",
      "@media(max-width:650px){#pmReviews{padding:17px;margin:15px 3%}.pm-review-list,#pmAdminReviews .pm-admin-grid{grid-template-columns:1fr}.pm-review-form{grid-template-columns:1fr}.pm-review-form .wide{grid-column:auto}}"
    ].join("\n");
    const el=document.createElement("style");el.id="pmReviewsCss";el.textContent=css;document.head.appendChild(el);
  }
  async function upload(file){
    if(!file)return null;
    if(!["image/jpeg","image/png","image/webp"].includes(file.type))throw Error("ارفع صورة JPG أو PNG أو WebP فقط.");
    if(file.size>5*1024*1024)throw Error("حجم الصورة يجب ألا يتجاوز 5MB.");
    const ext=file.type==="image/png"?"png":file.type==="image/webp"?"webp":"jpg";
    const path="reviews/"+Date.now()+"-"+Math.random().toString(36).slice(2,10)+"."+ext;
    const {error}=await db().storage.from("review-images").upload(path,file,{contentType:file.type,upsert:false});
    if(error)throw error;
    return db().storage.from("review-images").getPublicUrl(path).data.publicUrl;
  }
  function card(r){
    return '<article class="pm-review-card"><div class="pm-review-head"><span class="pm-review-name">'+esc(r.customer_name)+(r.is_verified?'<span class="pm-verified">عميل موثّق</span>':"")+'</span><time class="pm-review-date">'+date(r.created_at)+'</time></div><div class="pm-stars">'+stars(r.rating)+'</div><p class="pm-review-text">'+esc(r.review_text)+'</p>'+(r.image_url?'<a href="'+esc(r.image_url)+'" target="_blank" rel="noopener"><img class="pm-review-photo" src="'+esc(r.image_url)+'" alt="صورة مرفقة بالتقييم" loading="lazy"></a>':"")+'</article>';
  }
  async function loadPublic(id,box){
    const {data,error}=await db().from("reviews").select("*").eq("product_id",id).eq("is_published",true).order("created_at",{ascending:false});
    if(error){box.querySelector(".pm-review-list").innerHTML='<div class="pm-empty">تعذر تحميل التقييمات حالياً.</div>';return;}
    const rows=data||[],avg=rows.length?rows.reduce((a,r)=>a+Number(r.rating),0)/rows.length:0;
    box.querySelector(".pm-review-summary").innerHTML=rows.length?'<span class="pm-review-average">'+avg.toFixed(1)+'</span><span><span class="pm-stars">'+stars(Math.round(avg))+'</span><br><small class="pm-muted">'+rows.length+' تقييم من العملاء</small></span>':'<span class="pm-muted">لسه مفيش تقييمات للمنتج ده. كن أول من يشارك رأيه.</span>';
    box.querySelector(".pm-review-list").innerHTML=rows.length?rows.map(card).join(""):'<div class="pm-empty">لا توجد تقييمات منشورة لهذا المنتج حتى الآن.</div>';
  }
  function attachProduct(){
    const modal=byId("pmProductDetail"),content=byId("content");
    let root=null;
    if(modal&&modal.style.display!=="none"&&modal.querySelector(".detail-wrap"))root=modal;
    else if(content&&content.querySelector("article.product"))root=content;
    if(!root)return;
    const params=new URLSearchParams(location.search),id=params.get("product")||params.get("id");if(!id)return;
    let box=byId("pmReviews");if(box&&box.dataset.productId===id)return;if(box)box.remove();style();
    box=document.createElement("section");box.id="pmReviews";box.dataset.productId=id;
    box.innerHTML='<h2>آراء العملاء</h2><p class="pm-muted">تجارب حقيقية وآراء عملائنا في PaperMatte Store.</p><div class="pm-review-summary"><span class="pm-muted">جاري تحميل التقييمات...</span></div><div class="pm-review-list"><div class="pm-empty">جاري التحميل...</div></div><form class="pm-review-form" id="pmCustomerReviewForm"><h3>شاركنا رأيك في المنتج</h3><div><label for="pmCustomerName">اسمك</label><input id="pmCustomerName" maxlength="80" required placeholder="اكتب اسمك"></div><div><label for="pmCustomerRating">تقييمك</label><select id="pmCustomerRating"><option value="5">★★★★★ - ممتاز</option><option value="4">★★★★☆ - جيد جداً</option><option value="3">★★★☆☆ - جيد</option><option value="2">★★☆☆☆ - مقبول</option><option value="1">★☆☆☆☆ - ضعيف</option></select></div><div class="wide"><label for="pmCustomerText">اكتب تجربتك</label><textarea id="pmCustomerText" required minlength="5" maxlength="1200" placeholder="احكيلنا عن تجربتك مع المنتج والشراء..."></textarea></div><div class="wide"><label for="pmCustomerImage">صورة اختيارية (حد أقصى 5MB)</label><input id="pmCustomerImage" type="file" accept="image/jpeg,image/png,image/webp"></div><button class="wide" type="submit">إرسال التقييم</button><div class="pm-review-message" id="pmCustomerMessage" aria-live="polite"></div><p class="pm-muted wide">سيظهر تقييمك بعد مراجعته واعتماده من إدارة المتجر.</p></form>';
    root.appendChild(box);loadPublic(id,box);
    box.querySelector("form").addEventListener("submit",async e=>{
      e.preventDefault();const form=e.currentTarget,btn=form.querySelector("button"),msg=byId("pmCustomerMessage");btn.disabled=true;btn.textContent="جاري إرسال التقييم...";
      try{
        const image_url=await upload(byId("pmCustomerImage").files[0]);
        const payload={product_id:id,customer_name:byId("pmCustomerName").value.trim(),rating:Number(byId("pmCustomerRating").value),review_text:byId("pmCustomerText").value.trim(),image_url,source:"customer",is_published:false,is_verified:false};
        const {error}=await db().from("reviews").insert(payload);if(error)throw error;
        form.reset();msg.textContent="وصلنا تقييمك بنجاح. هيظهر بعد المراجعة، شكراً لثقتك في PaperMatte Store.";
      }catch(err){msg.textContent=err.message||"حصلت مشكلة أثناء إرسال التقييم.";}
      finally{btn.disabled=false;btn.textContent="إرسال التقييم";}
    });
  }
  async function mountAdmin(){
    const dash=byId("dashboard");if(!dash||dash.classList.contains("hidden")||adminMounted)return;
    const client=db();if(!client)return;
    const {data:{session}}=await client.auth.getSession();if(session?.user?.app_metadata?.role!=="admin")return;
    const layout=dash.querySelector(".layout");if(!layout)return;adminMounted=true;style();
    const panel=document.createElement("section");panel.className="panel";panel.id="pmAdminReviews";
    panel.innerHTML='<h2>إدارة تقييمات العملاء</h2><p class="muted">أضف تقييمات وصلتك على واتساب، أو راجع تقييمات العملاء قبل نشرها.</p><div class="pm-admin-grid"><form id="pmAdminReviewForm"><h3>إضافة تقييم يدوي</h3><label>المنتج</label><select id="pmAdminProduct" required><option value="">جاري تحميل المنتجات...</option></select><label>اسم العميل</label><input id="pmAdminName" required maxlength="80" placeholder="اسم العميل"><label>التقييم</label><select id="pmAdminRating"><option value="5">5 نجوم</option><option value="4">4 نجوم</option><option value="3">3 نجوم</option><option value="2">نجمتان</option><option value="1">نجمة واحدة</option></select><label>رأي العميل</label><textarea id="pmAdminText" required minlength="5" maxlength="1200" placeholder="اكتب نص التقييم كما أرسله العميل"></textarea><label>رابط صورة (اختياري)</label><input id="pmAdminImageUrl" type="url" placeholder="https://..."><label>أو ارفع صورة (اختياري)</label><input id="pmAdminImage" type="file" accept="image/jpeg,image/png,image/webp"><label><input id="pmAdminVerified" type="checkbox"> تمييزه كعميل موثّق</label><label><input id="pmAdminPublish" type="checkbox" checked> نشر التقييم فوراً</label><button type="submit">إضافة التقييم</button><p class="hint" id="pmAdminMessage"></p></form><div><h3>التقييمات الواردة</h3><div id="pmAdminReviewList">جاري تحميل التقييمات...</div></div></div>';
    layout.insertAdjacentElement("afterend",panel);
    const {data:products,error:pe}=await client.from("products").select("id,name").eq("product_type","product").order("name");
    if(pe){byId("pmAdminProduct").innerHTML='<option value="">تعذر تحميل المنتجات</option>';return;}
    byId("pmAdminProduct").innerHTML='<option value="">اختر المنتج</option>'+(products||[]).map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join("");
    async function refresh(){
      const list=byId("pmAdminReviewList");list.textContent="جاري تحميل التقييمات...";
      const {data,error}=await client.from("reviews").select("*").order("created_at",{ascending:false});
      if(error){list.textContent="تعذر تحميل التقييمات: "+error.message;return;}
      const rows=data||[];if(!rows.length){list.innerHTML='<div class="pm-empty">لا توجد تقييمات حتى الآن.</div>';return;}
      list.innerHTML=rows.map(r=>'<article class="pm-admin-review" data-review-id="'+esc(r.id)+'"><b>'+esc(r.customer_name)+'</b> · <span class="pm-stars">'+stars(r.rating)+'</span><div class="pm-muted">'+esc((products||[]).find(p=>p.id===r.product_id)?.name||"منتج")+' · '+date(r.created_at)+' · '+(r.is_published?"منشور":"بانتظار المراجعة")+'</div><p>'+esc(r.review_text)+'</p>'+(r.image_url?'<a href="'+esc(r.image_url)+'" target="_blank" rel="noopener">عرض الصورة</a>':"")+'<div class="actions"><button type="button" class="secondary" data-review-action="publish">'+(r.is_published?"إلغاء النشر":"نشر التقييم")+'</button><button type="button" class="secondary" data-review-action="verify">'+(r.is_verified?"إلغاء التوثيق":"توثيق العميل")+'</button><button type="button" class="danger" data-review-action="delete">حذف</button></div></article>').join("");
    }
    byId("pmAdminReviewForm").addEventListener("submit",async e=>{
      e.preventDefault();const btn=e.currentTarget.querySelector("button"),msg=byId("pmAdminMessage");btn.disabled=true;btn.textContent="جاري الحفظ...";
      try{
        let image_url=byId("pmAdminImageUrl").value.trim()||null;const file=byId("pmAdminImage").files[0];if(file)image_url=await upload(file);
        const payload={product_id:byId("pmAdminProduct").value,customer_name:byId("pmAdminName").value.trim(),rating:Number(byId("pmAdminRating").value),review_text:byId("pmAdminText").value.trim(),image_url,source:"admin",is_published:byId("pmAdminPublish").checked,is_verified:byId("pmAdminVerified").checked};
        const {error}=await client.from("reviews").insert(payload);if(error)throw error;e.currentTarget.reset();msg.textContent="تمت إضافة التقييم بنجاح.";await refresh();
      }catch(err){msg.textContent=err.message||"تعذر حفظ التقييم.";}
      finally{btn.disabled=false;btn.textContent="إضافة التقييم";}
    });
    byId("pmAdminReviewList").addEventListener("click",async e=>{
      const btn=e.target.closest("button[data-review-action]");if(!btn)return;const id=btn.closest("[data-review-id]").dataset.reviewId,action=btn.dataset.reviewAction;
      try{
        if(action==="delete"){if(!confirm("متأكد من حذف التقييم؟"))return;const {error}=await client.from("reviews").delete().eq("id",id);if(error)throw error;}
        else{const {data:current,error:ce}=await client.from("reviews").select("is_published,is_verified").eq("id",id).single();if(ce)throw ce;const patch=action==="publish"?{is_published:!current.is_published}:{is_verified:!current.is_verified};const {error}=await client.from("reviews").update(patch).eq("id",id);if(error)throw error;}
        await refresh();
      }catch(err){alert("تعذر تنفيذ العملية: "+err.message);}
    });
    await refresh();
  }
  function start(){
    style();const root=byId("pmProductDetail");if(root)new MutationObserver(attachProduct).observe(root,{attributes:true,childList:true,subtree:true});
    const content=byId("content");if(content)new MutationObserver(attachProduct).observe(content,{childList:true,subtree:true});
    const dash=byId("dashboard");if(dash)new MutationObserver(mountAdmin).observe(dash,{attributes:true,childList:true,subtree:true});
    attachProduct();mountAdmin();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();