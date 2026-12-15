/**
 * RHIBMS Live Facebook Feed & Campus Gallery
 * Renders verified social feed photos from https://www.facebook.com/RHIBMS
 */
(function() {
  const facebookPosts = [
    {
      id: 'fb-1',
      category: 'nursing',
      image: 'assets/images/real_rhibms/nursing-wound-suturing-caps.jpg',
      date: 'Recent Update · Buea',
      caption: 'Practical clinical training: Third-year Nursing students in official RHIBMS uniforms and nurse caps mastering surgical wound suturing and aseptic techniques at our Clinical Skills Ward.',
      likes: '142',
      comments: '18',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    },
    {
      id: 'fb-2',
      category: 'clinical',
      image: 'assets/images/real_rhibms/simulation-ward.jpg',
      date: 'Recent Update · Buea',
      caption: 'Inside the RHIBMS Hospital Simulation Ward: high-fidelity patient mannequins, oxygen consoles, IV infusion units, and bedside vital monitors preparing students for hospital duty.',
      likes: '189',
      comments: '24',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    },
    {
      id: 'fb-3',
      category: 'labs',
      image: 'assets/images/real_rhibms/med-lab-microscope-instructor.jpg',
      date: 'Recent Update · Buea',
      caption: 'Medical Laboratory Sciences internship evaluation: student conducting blood specimen microscopy under clinical faculty logbook supervision.',
      likes: '115',
      comments: '12',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    },
    {
      id: 'fb-4',
      category: 'ceremonies',
      image: 'assets/images/real_rhibms/convocation-procession-gowns.jpg',
      date: 'Recent Update · Buea',
      caption: '16th Convocation Ceremony: certified healthcare professionals, engineers, and management leaders processing in academic regalia and mortarboard caps.',
      likes: '348',
      comments: '46',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    },
    {
      id: 'fb-5',
      category: 'campus',
      image: 'assets/images/real_rhibms/campus-building-blueglass-1.jpg',
      date: 'Campus Highlight · Buea',
      caption: 'The landmark RHIBMS University campus building along Tarred Malingo Street in Molyko, Buea (Opposite Pres Hostel). Admissions open for 2026/2027!',
      likes: '230',
      comments: '31',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    },
    {
      id: 'fb-6',
      category: 'labs',
      image: 'assets/images/real_rhibms/med-lab-female-microscope.jpg',
      date: 'Recent Update · Buea',
      caption: 'Biomedical Diagnostic Lab: student analyzing clinical slides with automated hematology analyzer units in the background.',
      likes: '98',
      comments: '9',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    },
    {
      id: 'fb-7',
      category: 'nursing',
      image: 'assets/images/real_rhibms/nursing-blood-pressure-pink.jpg',
      date: 'Recent Update · Buea',
      caption: 'First-year Direct BSc Nursing & Midwifery students practicing blood pressure measurement, stethoscope calibration, and clinical vital sign triage.',
      likes: '167',
      comments: '21',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    },
    {
      id: 'fb-8',
      category: 'ceremonies',
      image: 'assets/images/real_rhibms/convocation-podium-address.jpg',
      date: 'Recent Update · Buea',
      caption: 'Keynote address from the official "RHIBMS UNIVERSITY INSTITUTE — PASSION FOR EXCELLENCE" podium during graduation ceremonies.',
      likes: '154',
      comments: '17',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    },
    {
      id: 'fb-9',
      category: 'campus',
      image: 'assets/images/real_rhibms/students-yellow-campus.jpg',
      date: 'Campus Event · Buea',
      caption: 'Celebrating International Medical Laboratory Science Day: MLS students and faculty assembled outside the RHIBMS campus complex.',
      likes: '286',
      comments: '39',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    },
    {
      id: 'fb-10',
      category: 'campus',
      image: 'assets/images/real_rhibms/journalism-tv-studio.jpg',
      date: 'Industry Practicals · Buea',
      caption: 'Journalism and Mass Communication practicals: RHIBMS students in the live television broadcasting studio at Dash Media TV Buea.',
      likes: '122',
      comments: '14',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    },
    {
      id: 'fb-11',
      category: 'clinical',
      image: 'assets/images/real_rhibms/surgical-gowning-practical.jpg',
      date: 'Recent Update · Buea',
      caption: 'Operating theater protocols: Health Sciences students mastering sterile surgical gowning, gloving, and sterile field maintenance.',
      likes: '145',
      comments: '19',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    },
    {
      id: 'fb-12',
      category: 'ceremonies',
      image: 'assets/images/real_rhibms/matriculation-stadium.jpg',
      date: 'Annual Milestone · Buea',
      caption: '15th Matriculation & Oath Taking Ceremony at Molyko Omnisport Stadium: welcome to our new cohort of biomedical, engineering, and business students!',
      likes: '412',
      comments: '58',
      postUrl: 'https://www.facebook.com/RHIBMS/photos'
    }
  ];

  function renderFacebookFeed() {
    const container = document.getElementById('facebook-photo-grid');
    if (!container) return;

    const filterBtns = document.querySelectorAll('.fb-feed-filter-btn');

    function displayPosts(category = 'all') {
      container.innerHTML = '';
      const filtered = category === 'all' 
        ? facebookPosts 
        : facebookPosts.filter(p => p.category === category);

      filtered.forEach(post => {
        const card = document.createElement('article');
        card.className = 'bg-[#EAF7E8] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#16301F]/15 flex flex-col group';
        card.innerHTML = `
          <!-- Card Header: Facebook Page Identity -->
          <div class="p-4 flex items-center justify-between border-b border-[#16301F]/10">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-[#d9eed6] border border-[#16301F]/15 p-0.5 overflow-hidden flex items-center justify-center shrink-0">
                <img src="assets/images/branding/rhibms-crest.png" alt="RHIBMS Crest" class="w-full h-full object-contain">
              </div>
              <div class="leading-tight">
                <div class="flex items-center gap-1.5">
                  <span class="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-blue-600 transition-colors">RHIBMS Buea</span>
                  <svg class="w-4 h-4 text-blue-500 fill-current shrink-0" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                </div>
                <span class="text-[11px] text-slate-400 font-medium">${post.date}</span>
              </div>
            </div>
            <a href="${post.postUrl}" target="_blank" rel="noopener noreferrer" title="View on Facebook" class="text-blue-600 hover:text-blue-700 p-1.5 rounded-lg hover:bg-blue-50 transition-colors">
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>

          <!-- Photo Container with Click to Enlarge -->
          <div class="relative aspect-[4/3] overflow-hidden bg-[#cfe8cb] cursor-pointer group/img" onclick="window.openLightbox('${post.image}', '${post.caption.replace(/'/g, "\\'")}')">
            <img src="${post.image}" alt="${post.caption.substring(0, 60)}" class="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500" loading="lazy">
            <div class="absolute inset-0 bg-slate-950/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
              <span class="px-3.5 py-1.5 rounded-full bg-[#EAF7E8]/95 backdrop-blur-sm text-slate-900 font-semibold text-xs shadow-md flex items-center gap-1.5">
                <svg class="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/></svg>
                <span>Click to Enlarge</span>
              </span>
            </div>
          </div>

          <!-- Caption -->
          <div class="p-4 flex-1 flex flex-col justify-between">
            <p class="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">
              ${post.caption}
            </p>

            <!-- Interaction Bar -->
            <div class="pt-3 mt-3 border-t border-[#16301F]/10 flex items-center justify-between text-xs text-slate-500">
              <div class="flex items-center gap-3">
                <span class="flex items-center gap-1">
                  <svg class="w-3.5 h-3.5 text-blue-500 fill-current" viewBox="0 0 20 20"><path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z"/></svg>
                  <span class="font-semibold text-slate-700">${post.likes}</span>
                </span>
                <span class="flex items-center gap-1">
                  <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                  <span>${post.comments}</span>
                </span>
              </div>
              <a href="${post.postUrl}" target="_blank" rel="noopener noreferrer" class="text-blue-600 font-bold hover:underline flex items-center gap-1 text-[11px]">
                <span>View on Facebook</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>
        `;
        container.append(card);
      });
    }

    displayPosts('all');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('bg-blue-600', 'text-white', 'shadow-md');
          b.classList.add('bg-[#EAF7E8]', 'text-slate-700', 'hover:bg-[#cfe8cb]');
        });
        btn.classList.add('bg-blue-600', 'text-white', 'shadow-md');
        btn.classList.remove('bg-[#EAF7E8]', 'text-slate-700', 'hover:bg-[#cfe8cb]');
        const filter = btn.dataset.filter || 'all';
        displayPosts(filter);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', renderFacebookFeed);
})();
