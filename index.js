
kaboom({
  global: true,
  fullscreen: true,
  scale: 3,
  debug: true,
clearColor:[1,0,0],
});








         
// Speed identifiers
const MOVE_SPEED = 120
const JUMP_FORCE = 360
const BIG_JUMP_FORCE = 550
let CURRENT_JUMP_FORCE = JUMP_FORCE
const FALL_DEATH = 460
const ENEMY_SPEED = 20

const SLICER_SPEED = 100
const SKELETOR_SPEED = 60


// sprites and images
//get sharable link, copy img and cut link to make it png form
let isJumping = true

loadRoot('https://i.imgur.com/')
//
loadSprite('coin', '/VFiklg1.gif')

loadSprite('WBC-going-left', 'o9CbNYY.png')
loadSprite('WBC-going-right', '/rYfXMpt.png')

//hhBlaVP.png
loadSprite('evil-shroom', 'hhBlaVP.png?1')
loadSprite('virus', 'hhBlaVP.png?1')
//LyN1IWt.png M6rwarW.png
loadSprite('brick', '/eGQ0TNc.png')
//hi
loadSprite('block', '/eGQ0TNc.png')
loadSprite('block2', '/eGQ0TNc.png')
///LyN1IWt.png
loadSprite('WBC', '/rYfXMpt.png')

loadSprite('mushroom', 'pzU0qoW.gif')

//0wMd92p.png dkeSOPL.png gesQ1KP.png
loadSprite('surprise', 'ACn0LZh.png')
// xpm3bRa.png
loadSprite('unboxed', '/eGQ0TNc.png')





loadSprite('2-top-left', 'ReTPiWY.png')

loadSprite('2-top-right', 'hj2GK4n.png')

loadSprite('2-bottom-left', 'c1cYSbt.png')
loadSprite('2-bottom-right', 'nqQ79eI.png')




//  mk1acnS.png /X5JYvXn.jpg nZR4Z8X.png  zjqqceX.png-img
loadSprite('bg', 'pxACvfD.jpg')

loadSprite('center', '4Mnu4Am.png')

loadSprite('virus2', 'kEPti7g.png')
loadSprite('virus1', 'hhBlaVP.png?1')


loadSprite('testing', 'u0JLBTP.png')

loadSprite('testingw', 'u0JLBTP.png')
loadSprite('testing3', 'u0JLBTP.png')
//background objects ect...



loadSprite('left-wall', 'rfDoaa1.png')
loadSprite('top-wall', 'QA257Bj.png')
loadSprite('bottom-wall', 'vWJWmvb.png')
loadSprite('right-wall', 'SmHhgUn.png')
loadSprite('bottom-left-wall', 'awnTfNC.png')
loadSprite('bottom-right-wall', '84oyTFy.png')
 //xlpUxIm.png
loadSprite('top-left-wall', 'xlpUxIm.png')

loadSprite('top-right-wall', 'z0OmBd1.jpg')
loadSprite('top-door', 'U9nre4n.png')
loadSprite('fire-pot', 'xpm3bRa.png')
loadSprite('left-door', 'okdJNls.png')
loadSprite('lanterns', 'wiSiY09.png')
loadSprite('slicer', 'kEPti7g.png')
loadSprite('skeletor', 'Ei1VnX8.png')
loadSprite('kaboom', '1fGsnD4.png')
loadSprite('stairs', 'VghkL08.png')
loadSprite('Etest', 'LGGBhuF.png');
//u4DVsx6.png
loadSprite('bg2', 'ls9W29q.jpg');





scene("game", ({ level, score }) => {
 
  layers(['bg', 'obj', 'ui'], 'obj');
 
//drawing map
  const maps = [
    [
      '                                                     ',
      '                                                     ',
      '                                               i     ',
      '                                           9         ',
      '                                        =========    ',
      '     %   -*-%-                                       ',
      '                                                     ',
      '                                      ==             ',
      '               `    `    `   `   `         ^  ^      ',
      '==============================   ===                 ',
    ],
    
       [
      '                                                     ',
      '                                               F     ',
      '                                                     ',
      '                                          =======    ',
      '                                   =====             ',
      '                            = =  =                   ',
      '                                                     ',
      '                  ========                           ',
      '               q                                     ',
      '              ===                                    ',
      '                                                     ',
      '          ==                         *=%             ',
      '                                                     ',
      '            ======= ==   == ==                       ',
      '                                = ===   ==           ',
      '                                                     ',
      '                                            9        ',
      '                                         =======     ',
      '       *===%=      `   ^                             ',
      '              =========  =    = = =  =  =            ',
      '             ^                                       ',
      '=========                                            ',
      '                                                     ',
    ],
    

    
  ]
//sprite for =
  const levelCfg = {
    width: 20,
    height: 20,
    '=': [sprite('block'), solid(), scale(0.8)],
    '-': [sprite('block2'), solid(), scale(0.8)],
    '$': [sprite('coin'), 'coin' ,scale(0.4)],
    '%': [sprite('surprise'), solid(), scale(0.8), 'coin-surprise' ],
    '*': [sprite('surprise'), solid(),  scale(0.8), 'mushroom-surprise'],
    '}': [sprite('unboxed'), solid() ,scale(0.8)],
   
    //test body() adds gravity
     '`': [sprite('virus1'), solid(), scale(0.3), body(), 'dangerous'],
    '^': [sprite('evil-shroom'), solid(), scale(0.3), 'dangerous'],
    '#': [sprite('mushroom'), solid(), 'mushroom', body() , scale(0.6)],
    '9':[sprite('virus2'), solid(), 'virus2', body() , scale(0.6), 'dangerous'],
    'q':[sprite('virus'), solid(), 'virus', body() , scale(0.6), 'dangerous'],
    //_!
    //LI
   
    'F': [sprite('testing'), solid(), 'testing', body(), scale(0.9), 'pipe'],
   'i': [sprite('testingw'), solid(), 'testing',  scale(0.9), 'bmw'],
   
  
    
    
//not moving add 'varname' like 'virus2' if remvove it moves
  }//-500 -700
  add([sprite('bg'), layer('bg'), pos(-500,-300)])
  



  const gameLevel = addLevel(maps[level], levelCfg)

  const scoreLabel = add([
    text(score),
    pos(30, 6),
    layer('ui'),
    {
      value: score,
    }
  ])

  add([text('level ' + parseInt(level + 1) ), pos(40, 6)])
  
  function big() {
    let timer = 0
    let isBig = false
    return {
      update() {
        if (isBig) {
          CURRENT_JUMP_FORCE = BIG_JUMP_FORCE
          timer -= dt()
          if (timer <= 0) {
            this.smallify()
          }
        }
      },
      isBig() {
        return isBig
      },
      smallify() {
        this.scale = vec2(1)
        CURRENT_JUMP_FORCE = JUMP_FORCE
        timer = 0
        isBig = false
      },
      biggify(time) {
        this.scale = vec2(2)
        timer = time
        isBig = true
      }
    }
  }

 

  const player = add([
    sprite('WBC'), solid(),
    pos(30, 0),
    body(),
    big(),
    origin('bot')
  ])





  action('virus2', (m) => {
    m.move(20, 0)
  })


   

  player.collides('virus2', (m) => {
      
    if (isJumping) {
       destroy(m)
    player.biggify(6)
    } else {
      go('lose', { score: scoreLabel.value})
    }
  
    
  })



  
player.collides('bmw', () => {
    keyPress('down', () => {
      go('scene2')

    })
  })


  action('mushroom', (m) => {
    m.move(20, 0)
  })

  player.on("headbump", (obj) => {
    if (obj.is('coin-surprise')) {
      gameLevel.spawn('$', obj.gridPos.sub(0, 1))
      destroy(obj)
      gameLevel.spawn('}', obj.gridPos.sub(0,0))
    }
    if (obj.is('mushroom-surprise')) {
      gameLevel.spawn('#', obj.gridPos.sub(0, 1))
      destroy(obj)
      gameLevel.spawn('}', obj.gridPos.sub(0,0))
    }
  })

  player.collides('mushroom', (m) => {
    destroy(m)
    player.biggify(6)
  })

  player.collides('coin', (c) => {
    destroy(c)
    scoreLabel.value++
    scoreLabel.text = scoreLabel.value
  })

  action('dangerous', (d) => {
    d.move(-ENEMY_SPEED, 0)
  })

  player.collides('dangerous', (d) => {
    if (isJumping) {
      destroy(d)
    } else {
      go('lose', { score: scoreLabel.value})
    }
  })

  player.action(() => {
    camPos(player.pos)
    if (player.pos.y >= FALL_DEATH) {
      go('lose', { score: scoreLabel.value})
    }
  })
  
//pipe testing
  player.collides('pipe', () => {
    keyPress('down', () => {
      
      
      go('win', { score: scoreLabel.value})
      
    })
  })
  
  //
scene('win', ({ score }) => {
  add([text(score, 36), origin('center'), pos(width()/2, height()/ 2)])
  
  
  
  
  
  

  

  add([text('You one Eques! You killed all the viruses, bacteria, and germs in the blood     e' +parseInt() ), pos(9, 6), ])
  
  add([text('stream. You also hopefully mutiplied yourself that way you can fight against     e' +parseInt() ), pos(9, 40), ])
  
    add([text(' the diseases. Good job and reload to play again!                                        e ' +parseInt() ), pos(120, 80), ])
  
  //diseases. Good job and reload to play again
})
  
 //yes bmw
 
 
  
  //loadsprite('E', 'LGGBhuF.png')
  

scene('scene2', () => {
  layers(['bg', 'obj', 'ui'], 'obj')

  const maps = [
    [
      'yccccc~ccccccw',
      'a            b',
      'a      u     b',
      'a            b',
      '             b',
      'a    G       b',
      'a   u        b',
      'a            b',
      'xddddddddddddz',
    ],
   
  ]

  
  const levelCfg = {
    width: 48,
    height: 35,
    
   
    'a': [sprite('left-wall'),  'wall'],
    b: [sprite('right-wall'),   'wall'],
    c: [sprite('top-wall'),   'wall'],
    d: [sprite('bottom-wall'),  'wall'],
    w: [sprite('top-right-wall'),  'wall'],
    x: [sprite('bottom-left-wall'),  'wall'],
    y: [sprite('top-left-wall'),   'wall'],
    z: [sprite('bottom-right-wall'),  'wall'],
    '|': [sprite('left-door'), 'door'],
    '~': [sprite('top-door'), 'next-level'],
     m: [sprite('stairs'), 'next-level'],
    'u': [sprite('slicer'), 'slicer', { dir: -1 }, 'dangerous'],
    'k': [sprite('skeletor'), 'dangerous', 'skeletor', { dir: -1, timer: 0 }],
    'F': [sprite('lanterns'), solid()],
    'G': [sprite('fire-pot'), solid(), 'door', scale(-0.4) ] ,

  }
  addLevel(maps[level], levelCfg)

  add([ layer('bg2')])
  
   add([sprite('bg2'), layer('bg')])
    const player = add([
    sprite('WBC'), solid(),
    pos(5, 190),  scale(1.5),
    {
      // right by default
      dir: vec2(1, 0),
    },
  ])


  
//⚥

 function spawnKaboom(p) {
    const obj = add([sprite('kaboom'), pos(p), 'kaboom', scale(0.5),])
    wait(1, () => {
      destroy(obj)
    })
  }
  
 
 function spawnKey(p) {
    const obj = add([sprite('Etest'), pos(p), 'Etest', scale(0.5),])
    wait(1, () => {
      destroy(obj)
    })
  }
  
  keyPress('space', () => {
    spawnKaboom(player.pos.add(player.dir.scale(48)))
  })


player.collides('door', (d) => {
    destroy(d)
    spawnKey(player.pos.add(player.dir.scale(48)))
  })


  keyDown('left', () => {
    
    player.changeSprite('WBC-going-left')
    player.move(-MOVE_SPEED, 0)
    if (player.pos.x < 0) {
			player.pos.x = width()
		}
    player.dir = vec2(-1, 0)
    
 
  })

  keyDown('right', () => {
   
			
    player.changeSprite('WBC-going-right')
    player.move(MOVE_SPEED, 0)
    if (player.pos.x > width()) {
			player.pos.x = 0}
    player.dir = vec2(1, 0)
    
    
  })


 

  keyDown('up', () => {
    player.changeSprite('center')
      if (player.pos.y < 0) {
			player.pos.y = height()
		}
    player.move(0, -MOVE_SPEED)
    player.dir = vec2(0, -1)
  })

  keyDown('down', () => {
    player.changeSprite('center')
    
    if (player.pos.y > height()) {
			player.pos.y = 0}
			
    player.move(0, MOVE_SPEED)
    player.dir = vec2(0, 1)
  })


  keyDown('a', () => {
    player.move(-MOVE_SPEED, 0)
     player.changeSprite('WBC-going-left')
  })

keyDown('w', () => {
    player.changeSprite('center')
    player.move(0, -MOVE_SPEED)
    player.dir = vec2(0, -1)
  })

 keyDown('s', () => {
   
     player.changeSprite('center')
     player.move(0, MOVE_SPEED)
    player.dir = vec2(0, 1)
  })
  
  keyDown('d',  () => {
    player.move(MOVE_SPEED, 0)
     player.changeSprite('WBC-going-right')
  })


  player.collides('door', (d) => {
    destroy(d)
  })
  
  //marker
   
  player.overlaps('next-level', () => {
    go('game', {
       
        level: (level + 1),
        score: scoreLabel.value
      })
  })
  
 


  collides('kaboom', 'slicer', (k,s) => {
    camShake(4)
    wait(1, () => {
      destroy(k)
    })
    destroy(s)
    scoreLabel.value++
    scoreLabel.text = scoreLabel.value
  })

  action('slicer', (s) => {
    s.move(s.dir * SLICER_SPEED, 0)
  })

  collides('slicer', 'wall', (s) => {
    s.dir = -s.dir
  })

  action('skeletor', (s) => {
    s.move(0, s.dir * SKELETOR_SPEED)
    s.timer -= dt()
    if (s.timer <= 0) {
      s.dir = -s.dir
      s.timer = rand(5)
    }
  })

  collides('skeletor', 'wall', (s) => {
    s.dir = -s.dir
  })
  
 
  
  
  //collides go to lose
player.collides('slicer', () => {  go('lose', { score: scoreLabel.value})
   
  
})

 


})



  























//platform



 
  keyDown('left', () => {
    player.move(-MOVE_SPEED, 0)
     player.changeSprite('WBC-going-left')
  })


 keyDown('down', () => {
   
     player.changeSprite('center')
  })
  
  keyDown('right',  () => {
    player.move(MOVE_SPEED, 0)
     player.changeSprite('WBC-going-right')
  })


 

  keyDown('a', () => {
    player.move(-MOVE_SPEED, 0)
     player.changeSprite('WBC-going-left')
  })


 keyDown('s', () => {
   
     player.changeSprite('center')
  })
  
  keyDown('d',  () => {
    player.move(MOVE_SPEED, 0)
     player.changeSprite('WBC-going-right')
  })

//thank the lord stay humble






  player.action(() => {
    if(player.grounded()) {
      isJumping = false
    }
  })

  keyPress('space', () => {
    if (player.grounded()) {
      isJumping = true
      player.jump(CURRENT_JUMP_FORCE)
    }
  })
})




scene('lose', ({ score }) => {
  add([text(score, 32), origin('center'), pos(width()/2, height()/ 2)])
})





start("game", { level: 0, score: 0})