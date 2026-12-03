/* V8.2: dữ liệu giả lập, chỉ khởi tạo một lần trên mỗi trình duyệt. */
(()=>{
 const key='don8_submission_seeded';
 const seed=(k,v)=>{if(localStorage.getItem(k)===null)localStorage.setItem(k,JSON.stringify(v))};
 try{
 // V8.8: merge products promoted from local Admin into the published catalog.
 const additions=JSON.parse(localStorage.getItem('hw_admin_add')||'[]');
 const editsExisting=JSON.parse(localStorage.getItem('hw_admin_edit')||'{}');
 const publishedIds=new Set(PRODUCTS.map(p=>p.id));
 const duplicates=additions.filter(p=>publishedIds.has(p.id));
 for(const duplicate of duplicates){
  const patch={...duplicate,...editsExisting[duplicate.id]};
  if(patch.old<=patch.price)patch.old=null;
  if(duplicate.id===1796277330633&&typeof patch.desc==='string')patch.desc=patch.desc.replace('Mô hình chính hãng SHF Dragon Ball: SHF Naruto hãng Bandai','Mô hình S.H.Figuarts Naruto của Bandai');
  editsExisting[duplicate.id]=patch;
 }
 if(duplicates.length){
  localStorage.setItem('hw_admin_edit',JSON.stringify(editsExisting));
  localStorage.setItem('hw_admin_add',JSON.stringify(additions.filter(p=>!publishedIds.has(p.id))));
 }
 // Fixed submission campaign: same dates on new browsers, not a rolling timer.
 const campaign={1:1790000,7:369000};
 const saleDefaults=price=>({flashPrice:price,flashStart:'2026-12-03T00:00',flashEnd:'2027-03-31T23:59'});
 const migrationKey='don8_v88_sale_migrated';
 const endMigrationKey='don8_v891_sale_end_migrated';
 if(localStorage.getItem(key)){
  // One-time migration: fill only missing/empty sale settings. Preserve explicit schedules,
  // stock, price, orders, images and user data. Later Admin edits must not be overwritten.
  if(!localStorage.getItem(migrationKey)){
   for(const [id,price] of Object.entries(campaign)){
    const base=PRODUCTS.find(p=>p.id===Number(id)), patch=editsExisting[id]||{};
    if(base&&price<Number(patch.price??base.price)&&!Number(patch.flashPrice)&&!patch.flashStart&&!patch.flashEnd){
     editsExisting[id]={...patch,...saleDefaults(price)};
    }
   }
   localStorage.setItem('hw_admin_edit',JSON.stringify(editsExisting));
   localStorage.setItem(migrationKey,'1');
  }
  // V8.9.1: extend the three existing campaign products once, without resetting
  // the rest of the catalog, orders, reviews, prices, or inventory. Respect disabled sales.
  if(!localStorage.getItem(endMigrationKey)){
   for(const id of [1,7,1796277330633]){
    const base=PRODUCTS.find(p=>p.id===id), patch=editsExisting[id]||{};
    if(!base)continue;
    const effective={...base,...patch};
    if(Number(effective.flashPrice)>0&&Number(effective.flashPrice)<Number(effective.price)){
     editsExisting[id]={...patch,flashEnd:saleDefaults(0).flashEnd};
    }
   }
   localStorage.setItem('hw_admin_edit',JSON.stringify(editsExisting));
   localStorage.setItem(endMigrationKey,'1');
  }
  const banners=JSON.parse(localStorage.getItem('don8_banners')||'[]');
  let changed=false;
  for(const b of banners){if(b.id==='demo-1'&&b.image==='assets/logo.png'){b.image=PRODUCT_IMAGES['SHF-001'][0];changed=true}if(b.id==='demo-3'){if(b.image==='assets/logo.png'){b.image=PRODUCT_IMAGES['ANI-001'][0];changed=true}if(b.desc==='Ưu đãi demo và đặt trước mô hình yêu thích.'){b.desc='Khám phá ưu đãi và đặt trước mô hình yêu thích.';changed=true}}}
  if(changed)localStorage.setItem('don8_banners',JSON.stringify(banners));
  return;
 }
 const now=Date.now(), day=86400000, iso=n=>new Date(now+n*day).toISOString();
 const edits=Object.fromEntries(PRODUCTS.map(p=>[p.id,{cost:p.cost??Math.round(p.price*.65/1000)*1000}]));
 for(const [id,patch] of Object.entries({"1": {"name": "S.H.Figuarts Iron Man Mark 85", "code": "SHF-001", "cat": "shf", "brand": "Bandai Tamashii", "price": 2150000, "old": 2450000, "stock": 5, "desc": "Figure khớp cử động cao, kèm nhiều tay thay thế và hiệu ứng repulsor. Phù hợp cho người sưu tầm và trưng bày.", "isNew": false}, "2": {"name": "S.H.Figuarts Spider-Man Far From Home", "code": "SHF-002", "cat": "shf", "brand": "Bandai Tamashii", "price": 1450000, "old": null, "stock": 8, "desc": "Bộ phụ kiện đầy đủ gồm tay phóng tơ, mắt thay thế và đế trưng bày. Khớp cử động linh hoạt với 30+ điểm khớp.", "isNew": true}, "3": {"name": "S.H.Figuarts Son Goku Ultra Instinct", "code": "SHF-003", "cat": "shf", "brand": "Bandai Tamashii", "price": 1890000, "old": 2100000, "stock": 0, "desc": "Phiên bản Ultra Instinct với tóc bạc và hiệu ứng khí chi tiết. Hiệu ứng aura màu trắng bạc đặc sắc.", "isNew": false}, "5": {"name": "RG 1/144 RX-78-2 Gundam", "code": "GUN-001", "cat": "gundam", "brand": "Bandai", "price": 980000, "old": null, "stock": 12, "desc": "Real Grade với khung xương trong, lắp ráp không cần keo. Bộ decal chi tiết và khung inner frame hoạt động được.", "isNew": false}, "9": {"name": "Nendoroid Hatsune Miku", "code": "ANI-001", "cat": "anime", "brand": "Good Smile", "price": 1250000, "old": null, "stock": 7, "desc": "Nendoroid chibi kèm nhiều biểu cảm và phụ kiện. Mặt cười, mặt ngại ngùng và mặt hát đều có sẵn trong hộp.", "isNew": true}, "12": {"name": "Bộ đế trưng bày Action Base 5 (3 cái)", "code": "ACC-001", "cat": "acc", "brand": "Bandai", "price": 290000, "old": 340000, "stock": 30, "desc": "Đế đỡ trong suốt, chịu lực tốt cho figure và Gunpla. Điều chỉnh độ cao và góc nghiêng linh hoạt.", "isNew": false}, "15": {"name": "MG 1/100 Wing Gundam Zero EW", "code": "GUN-005", "cat": "gundam", "brand": "Bandai", "price": 1650000, "old": null, "stock": 7, "desc": "Wing Zero với đôi cánh thiên thần đặc trưng. Khung xương chi tiết dòng Master Grade. Fan Gundam Wing ai cũng muốn có.", "isNew": false}, "16": {"name": "Pop Up Parade Nezuko Kamado", "code": "ANI-004", "cat": "anime", "brand": "Good Smile", "price": 890000, "old": null, "stock": 9, "desc": "Pop Up Parade series với chất lượng tốt giá hợp lý. Nezuko trong hộp tre cực kỳ đáng yêu.", "isNew": true}, "17": {"name": "Sơn lót Gundam Mr. Surfacer 1000", "code": "ACC-002", "cat": "acc", "brand": "Mr. Hobby", "price": 180000, "old": null, "stock": 25, "desc": "Sơn lót chuẩn Nhật, bề mặt mịn, bám sơn tốt. Dùng cho Gunpla và figure trước khi sơn màu.", "isNew": false}})) Object.assign(edits[id]||{},patch);
 for(const [id,price] of Object.entries(campaign))Object.assign(edits[id],saleDefaults(price));
 Object.assign(edits[3],{preorderEnabled:true,deposit:300000,releaseDate:iso(45).slice(0,10),preorderLimit:12});
 seed('hw_admin_edit',edits);
 const customers=[{name:'Khách demo A',email:'demo-a@example.com'},{name:'Khách demo B',email:'demo-b@example.com'},{name:'Khách demo C',email:'demo-c@example.com'}];
 const makeOrder=(n,id,qty,status,offset,c)=>{const p=PRODUCTS.find(x=>x.id===id),sub=p.price*qty,shipFee=sub<1000000?30000:0;return {id:'DEMO-'+String(n).padStart(3,'0'),date:iso(offset),items:[{id,code:p.code,name:p.name,qty,price:p.price,cost:edits[id].cost}],shipping:{...c,phone:'0900000000',address:'Địa chỉ minh họa',district:'Quận demo',city:'TP.HCM'},customerEmail:c.email,accountEmail:c.email,payment:'cod',subtotal:sub,shipFee,discount:0,total:sub+shipFee,status}};
 seed('hw_orders',[makeOrder(1,5,4,'completed',-34,customers[0]),makeOrder(2,6,2,'completed',-15,customers[1]),makeOrder(3,9,2,'completed',-3,customers[0]),makeOrder(4,7,1,'shipping',-2,customers[2]),makeOrder(5,11,1,'new',-1,customers[1])]);
 seed('don8_customers',customers);
 seed('don8_receipts',[{date:new Date(now-35*day).toLocaleString('vi-VN'),id:5,name:PRODUCTS.find(p=>p.id===5).name,qty:16,cost:edits[5].cost,supplier:'Nhà cung cấp demo'},{date:new Date(now-5*day).toLocaleString('vi-VN'),id:7,name:PRODUCTS.find(p=>p.id===7).name,qty:21,cost:edits[7].cost,supplier:'Nhà cung cấp demo'}]);
 seed('don8_preorders',[{id:'PRE-DEMO-001',productId:3,product:PRODUCTS.find(p=>p.id===3).name,name:customers[2].name,email:customers[2].email,phone:'0900000000',qty:1,deposit:300000,status:'new',date:iso(-1)}]);
 seed('don8_vouchers',[{code:'DON10',percent:10,cap:100000,enabled:true},{code:'WELCOME5',percent:5,cap:50000,enabled:true}]);
 seed('don8_banners',[{id:'demo-1',title:'Đam mê không giới hạn',desc:'Khám phá thế giới action figure, Gunpla và đồ sưu tầm.',image:PRODUCT_IMAGES['SHF-001'][0],enabled:true},{id:'demo-2',title:'Gunpla – Lắp ráp đam mê',desc:'Khám phá dòng Gundam và dụng cụ lắp ráp.',image:PRODUCT_IMAGES['GUN-003'][0],enabled:true},{id:'demo-3',title:'Flash Sale dành cho nhà sưu tầm',desc:'Khám phá ưu đãi và đặt trước mô hình yêu thích.',image:PRODUCT_IMAGES['ANI-001'][0],enabled:true}]);
 localStorage.setItem(key,'1');
 localStorage.setItem(migrationKey,'1');
 localStorage.setItem(endMigrationKey,'1');
 }catch(e){console.warn('Không thể khởi tạo dữ liệu demo',e)}
})();
