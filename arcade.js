// Пиксельные мини-игры в профиле Dota 2
(() => {
'use strict';
const panel = document.querySelector('#game');
const names = [...panel.querySelectorAll('.heroes span')];
const games = [
  { title:'Эхо-удар', tone:'#ffc27d', tile:'#302027', edge:'#704235', action:'Ударить',
    hint:'Жди, пока слизни войдут в круг, и бей до того, как они коснутся тебя. Чем больше врагов за один удар, тем больше очков.',
    make:earth },
  { title:'Ночной полёт', tone:'#c6b1ff', tile:'#231f40', edge:'#52467d', action:'Взмах',
    hint:'Каждое нажатие — взмах крыльями. Пролетай между башнями и собирай лунные осколки. Берегись верхнего и нижнего краёв!',
    make:flight },
  { title:'Кража заклинаний', tone:'#a2f6b6', tile:'#152e2a', edge:'#2c674e', action:'Украсть',
    hint:'Укради заклинание, когда оно войдёт в зелёную зону. Попади в самый центр, чтобы удвоить очки. У тебя одна попытка на каждый выстрел.',
    make:steal },
  { title:'Разгон', tone:'#8bdeff', tile:'#13293d', edge:'#295d7c',
    hint:'Меняй полосу, обходи камни и собирай молнии. Собери три молнии, и на 4 секунды сможешь разбивать камни за очки!',
    make:race }
];
const iconData = ["iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAGNUlEQVRYw8WXa2xUxxXHf/fu7r378r5gjdd2GuLs2uWVLBBbcSlpINDGKmklEoWmEkpQm0gVfI0SRSQu+YAUNZVSBQRBSqSolfICqbRNKSKFJCCqGGMTEooBK8IYs37hfdje9+7kw3jXXrxrm0850khHZ/7nf86cmXvuDPzAotwN2KEiCrpJMZIR2Vk6QCy/cF7jQgNnVSMr/D4C+jAAv25dXII5+r9RAK6lqvm6NySM+eyCEpk3AYeK2NDyEM8sHaQ5mOToyRQXhnQABqJ58kJDVdIABJekaN+Y5NyFGj64XsOpjk4xXxLG+YIferqe5mBf2fk6pwpkAZXOGfbmYIrmYB/nltbzwsc350xCnS94YyC9kF0qK42BNIeeri85O3e9BTFvK6pLm2H5BIDhaKYsfrz20WnfSBqunZ+Tv2wFChk3B1PUOqMA1PrS1Prmr8ZMXK0zSnMwVcI5bwIFYOc76zH77GRT8ZL5xQ01AIxOZEvGzLmCZFNxzD47ne+sr5iEemfwx9q20L3XC4lBQmEH0Yk0Ti0EQMZTVcSOjmbK6gWMUwsRnUgTCjsgMUj3Xi+PtW2ZlYQ6M/jLz67jzfVf0Z+sJqaYGYlCR3eYro6rMNKPKZ3l8c11AGhGlUwiRyaRQzNKmsc312FKZ2Gkn66Oq3R0hxmJQkwx05+s5s31X/Hys+tKklAKwd/d8zPWmP4PQM5iIu3w8NLr39I7YGIwneGjXS7WrF3Gnw5dZCieZY3fSSScBMDlNtPVG2WJ1ciLLzxA1/nLbNsXoUYz4a/L8MZrK9FiYxgSslJdmeX8rv0LYnkU+RUYDJjztwDoG58gHXKg6XEsJp3N/jxnB+GJfRE+3N7D/QEb9nCOP/87gjpVv3w+ye83VbHEbeD0yR5+89cIqzzwkxoYzOoMX46TTuXQ7BPcW2WXsQwGyOemy+9QEfd7vcI1pe99yiMu7b5H7FimiVVuRM/7vxQaiOdWO0WgShPrqikZgSpNPLfaKTQkdpUbsWOZJi7tvkfsfcojHCrCNRWjEK+4BeW+Ap8HTrX7AfjFa73Th8Zi4WoozRpvrsSva8RAo08jn0gUbcdfl/4b9vQSGpO2O7ti2T7w84CKW8BbR8eKRK31Cifa78Opw6YmCx6PvWRsarLg1OFE+3201ivF4G8dHcMtJGc5Mdxp0BX+2OoShJLQN5ggmsyz1m/l0bUejpwJc/DsOEajhjWXIpfJFceNuJHzA3GWVin8Yav8Ug79Z5T/doYB8OuCi2FICfbMjFe2Fdt1aHDBdxHo6k/xl8PDPOi3YrZrrHTB0PgkdZ5S15HxSVa6wGzX+PzCBF/3xrkclqe+wSU5y0nZulyatLG9EVZ7QUVnsU3Fa1bovhwjklUI1uqc7M/wxU05TvZnCNbqRLIS4zUrLLapqOis9sL2Rsm5IHGoiGearOJYG+LhRYgTO33ixE6f0EHYjQhN0YVHU0WNWxOgCpC6R1OFpujCbkToTPs9vAhxrE1ylmvFZbfAYynFbdk/hNcGtyd1Wn9kYRILS61gbbACEJ+Mcz0ONqDjBnhtKbbsH+JfO5dU5JwzAae9FHzxxTqODQuOnBrik121APR0XgHGi5gfP9QEwJP7rvHkhnraqhVuxLMVOedMYPC2ClWwYzm8+qH8Ef3jpeX8doWDv5/vg3iOKwM5Ipq8F7rSo/QkvgOrgSO7AgD86g3Z1ncsn8G5kEMYy6McviJ/wQYB7S1TVRiNcHE0gq7beO9sEr/TSIDbBLiN32nkvbNJdN1WxIH0NUwt/PCVeNlLasUr2UdXFRZZZtsPfDqMy6pQr2f58qbgy5uCej2Ly6pw4NPhWfhFFslVSSpeyUaiAq8DxuOwtQl2v3uruKp/Xhcc+BbO3JrGN1QJnlg5jdsqjwReh+SqJGUrEMujnB6Dgakz9vkNGfiRBrmS6+My+CstCq+0KJy5JW0gMe0t0gckx+mxyo+VilsQy6M8/5nUPVM9xJQTvP2NDH5w4zT24EZpe/sbiZnp8/xnc7+UKiZQSGLbcXAbZ+/X33rK6wWM2wjbjs//TFvQG67QwXauAM0E54blin8qW0JRb66GdAb2X5pewHzcC35EzvW4qFS9u8H/YPI9B3Ce+j72hgIAAAAASUVORK5CYII=",
"iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAJj0lEQVRYw4WXa4xdV3XHf/txzrmPc+/cufPyjD2ecTxjJ07c1IkTiGMgmDSRlVAUqS2oSlqkqg+pLRJSVaFWKkJ8qPhQtUqKEPABCQSllYqgVCUpBYLSOJCHcWInTrAdJuN5eZ53Zu7c896rH+71RHGBLOnofFl7//97rbXX/i9TAzSQK0DBcK1MlOZIqQLOgleDwqJsDU0AIkABPX8NGMCg0fiIDsAGgINKCFmGDhroIqOEJccBEAIVQAsgvG0r21HXRQyIgjQT/JJI3qGvGiDkXcceAdeFQhDA0ahWIYugVBLSRDAhLhcMAUUPnN01oDMUxfUNLWgLyi9DIlCqy9ETJ0E5IGdzewXb9e4eXStQBocBNKbn042Q45YTJ8ELBeeRa9sloLvLCwwZAViCd8ZSqW5wSmNy28kPC4SCXwMs+vpqDFgPvDKYKlAFAizergeVAIwvdz34MSE8IFAD63dxFGg8PKoA5e6GqncqylAelxOnHxN0Q/BCADxT7QHXAV8Im0KlKZSaQmlEUAMCDSDobmSAkoVwSI4/8FGBAcFvgr2OY3rYVAGvl1cDDMrR+z8uUBOCJugy+E1gD9ibhMoR+ejffUke+/svC7UJoT4tf/jZr8ojn/yi4P+GEBwWqvuhVIXAdv9U5Mj9jwmMCL59O9IqwKIdiO4VXQhmDGw/+B7oFEwNvBGhNs7xP/kkkRjOJh3KWQvMCHTgSraHFWW4+ROfp14Wnv/cpwSrwWwpVAy5kJsahKPQiUFtgRJQKRYtkFswDaAu0x/4MAuLc2AU4IM/Jvf82WdYkSa/2PYZnZxCJesk0QwMTYGq0c5r1Mem2Y6F1WiDvX/8GYaq25z7/N8K8WVFqcb60iaHTzzIG0//m6CMgjbkKZoC0FWoHpSTn3qcxKuz9sqrEMUQBzL50F8yE+/F9B1i8uBxSvTTZweomhAiBblmyK/jR46aKzFYHkabfbzVOUD9tz4Bril2p8PqhYvsFB4f+pt/BG9UsJXeZZIYtJXBh34XqQ4jpRBEY6lzyx33sffoKcKJO9DlQZLUkXVSTAZlU4ZKHQrwC/AKi3EWyXwGhqZwlQNM3X6ao8cfIqcCXgNV6mfTlel78BFInfRuswca0pWrZJvXiPKcqYd/j5wBtsvjLHQcraQgkQyrBU/neDrHaAXagHO9bqYp8LFBmXZUMDLSR2ZqrPv7gCkmPvDbRDZEF0K6sd69kgVYyMAIWz/6H6429jMyMszFc+e474/+mnD8CBelgWcMnji0y/EQJE3pRBuwugDVPgqTkljIpJtR6wesrcU0LEzf+xGOHD/JD3/6IhN79rCxskx0/hXI091+BlnCe//g4yw+9SSb6wvs3T/OhaUOL15aZWd5i75c4bYjqqZEoC1KHJ6ksCeESsSm3sTVFG2bkgK5S6h7itZaizOvX+O5yyuMTYyztPgml77xdaZPfaj7CKhuWwAdUA6bDL3vFHP//R2wNfY98hcsrO7A0tNEi1WmbvtNtHPEUUIYAO0E4jZUPbJ8i7X1WeqNm+gsX6XhCTOv/4zNnYQs66OxZz9X//0fIFqmcv/DDA6PcAmv29dQFtKC7bzM5k4KbguiDpn2sf4W6YWv0H94lLPP/ICxQ/exf9+dtDY26SODIoVY8OOEwTAjW3uNbPYsb1w+Q79ZZnXF4R35c6qVfuisgLRBSrQjH1KD9X001kKtwkCQMVp1TB87Ai7HK1cYu+kgtDd44ouPMzI2xPyLZ3j51Qt04pTVlXXuOvE+7nzPCeL2Dq21Dd64+Bpv/uTHTE7u5Z8e/2eYv8bk1EHSIoYyHDp1N40gZqRqQWvyJEehAfGBioAPaA4+8Chb46cp750mZA1DjLFlzj17Fl3ax73HbqVfzfEf//IFIOWB3/9TstrN/OiZF2BniTvvuRvlDInz2ZEq6/OvUNr4IUtPfq0rPPIc9I7CRajuC9d9UAsszoSC3cv+j/0VC0kdz+/D+hW0NajCUAmaHBiuU5cZ5q+8hBbH2KE7WMgGWGpDVqRo6xPvFLQ3r1Flg4ZdYu57T8DGFXBOIfmuCrEWn57GwQHG5KpI35LZb34adJPcDVF6/+8QTtxOp/AIKh5iNSoRXn3+LMVWm4nRo/Q1SixtRex0FKrYIbpyFs49SdtdpR3PQLYAoCweCkXW0xX2ujpxvUgUaQf8AGgxeOQo9eE7WYwjtIC2HhlCJgm+Tbjr6CF0oqhZj5Yr8DwNTghLHkkojHzwGHohZ/7cRbQBXYAh72H1dE1OSkEKxEDapZM59tx6N6vnZ/nFSoSpNUlcQS4ppZqPCXJ8vc35l77PGy+fIQgcortqJ5A2JCsYnbG4tMr8+Vn23PJenCmRA1lPz3VTr1Eo3mFKa6SwMnD0JIk/Ssf1M3LwGBuFT25KHJjYSxDPceF7T7AvFMrUmG/B9IOP0vGavHV1EfKYgYpjY/51dNzCz1doXXoOz6Sq6OQoQHC4HpV3EgDwKoiUZfjWE+RFwMD4NJFfJY62aP38ZfLFiyDznH74FFYC/vO7P0CKMnb0FsIj9zI0PAbrc7jtFTY2l1j/+XmIl1VXN/ZSTQr6RgI9iaytwRUlCccPUeQVoqKno+IYxHHqgXvoRLOcf/UsOjfcftsx6pUG//X0C5DVoNYPNsFP1wkqGdtvngddVriiF/oct0tA3UBgNxQWCOXwiY+QVPaxHQ7RSn1G+iZRaQe/uEYz9CgFIbNzy3jVOs4LWGxtM1j3kZXX8KOrzLz0FGTbCmOgcL26d6BSUNxYATdaBdSwTL7nNKX+cZaSGi3G6RufYKzPcWB0AC2auaU1ZpbXaS28xVhY4MVLSDLP7LPfBjYVOu4ONKJ33z9UvivGf42loFvM/ORfmbpyhlPFNWpmi3axTWWwTh4Yct/h1z0KhLotOBxd5mDrJWaf/SawATrvTVP05ovrXzfi9tcTcKBi1U8iBzrzbM1k3Hx8jNeKRa7OtdmoVPGUI4l28PItjk2U8Z55gaZeo8EmLS3qHWndJfG2vTsBF+MBur3AvqESz778LWqH7yZ2k6xGfRhVoKI1BkyLSz/+Po8OWhZnFnH/D/mXm35XDwcZqJ+2ruHCnPnL/8vS899l0C1RS+ZoqjWaao1LT32d2TefI1cpP1texgNltNq9Wb/K1LsSMOAV0JuiZQOtiqAGuRGU7RVXAcopijZVcvFBtenOfwrVazrul6K9KwHtdUeELAVfQSGKAsGgEK1QxqNwgrZVXJaBiynhU1D0JmbBXe97N+Qf4P8Aohg3HwXxXWgAAAAASUVORK5CYII=",
"iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAJFklEQVRYw8WXaXRV1RXHf+ecd++bkpd5hEQDBDEFo2aJCEWjTCqNOBQX2jq1y9W5tbXKsrgcq+KqVqxa62qrImpbBa04ASIgOBQCAYcQxYEAGSUkIS8vedM9ux+YTEGlH7q617qfzrl7+O+9//tsJSLC/1F8/81lYwzWWgCUUhxbXoUnUTo6Oobci8fjKKWOSqc+WuOBQABrLdOnT0cpA2h2d3bQs3sAL+mRSqWora0llfIIh8NHHZQ62hQopfZ/hpHHVhAbHISUwihNSmvCQYfWXTtI2CQiwtFm9qhT4HkexhiUTtOfSjC7oIMTRp4IVtj0aRNL9uaRsGmUUnied9QIICKilBLHceTrxFor2dnZAkqCIJX5EakqL5IsrQWQrJxsSSQSX6vHcYxo7RMREX0A3p//+Bp8yveV0BljmHn++cw4rw4nI4tRJ02mbHQNCTfA1Lo6ZnyrjkAg8DWpdPjJD29AxNtnS0TE8fml6rhxcvPc+QJIMpk8zGtjjFx+5RWyeetWOfPcc+T1ZSul+/M+6erolRWvrJQzzj5Xmpp3yNVX/0CUUkeM3BhXbr5hgYwZNVYMRqy1whcPTzlxvMz92U0SDIbFeod+VErJwoULZdXrayQzN1fmzrtREomUdLR2Skdrp4gVufGW2yWSWyhvrHtTFi9+TgCx1h7UAci1v5grNdWnik/5ROy+lB5sw3Q6waYtG9ne/Bm1E6fgGJdkMolSinl33Es0bblt/p3UTjuLmopKHAOhgEsg6AMFY44tZdqZk7n19tvpiPZxy2/no33mYOqmnD6T7Z+0sOndeuI2DrIv9UN4wGLZ1FjPrOkXIaiD9TBuTBVvr1tHUUkh5aUlNG3fijIaR2kc4wCwc+cOhpcWk1eYw+Y3N1I9rhrsPh3KKmbPvJh3t64HrTCYgww0pA2ttThOgL8+/TA3/vpmMkPZAES7eyjJL2TNOytp2RlAe8JNVogPgMaDCKxa+wbxdIJUyqPmpDx69gyCsvh8PuZdcxdPPfMUn27/hHh8YEhRDkFAKUU6naC7r4usUISUjQNQlJ3Hpx99SPvONnZ3fs6HTY18WL+ZjHSISDJE4/p63nu/ka6Objp2ttHW0kp2hnugzYkEA2zdvhkRwXXdL3fggLS0NFNSWklGVhFoRb4WAoEQE6snMa7ym8T3RHjy2cfQTgz8MZ5b8gTp3jDjRpxJTfVEwoEMCoMOWsAXCVNSWklP717A7qfxr3EANCG/SyLWh7aCUopkdx+fzHuNvMfWkpqyk6VL1pFKRPGI8+zTq7A1beQ9tZaPb3qB3t69+D1QKNJ9MXIjmYA9ornDqFhrH4seeo6FT9yPRxKrFTmRHOL9AXIre7kl43SuXF7OBSc3subV9aAMLXk9LH5jIhXkUj9iB4k+S05mBKUVSlkeXHQPzz+yEmPMYTQ9xCVjDJdefBVVFaNY/uYKrLfvOLcglw+2b+CtMUEaVAhH+/DquviooYkd9Y14szrIV4odFrZUJdn6WSO5hQX7ud7Hitdf5bgxlVx2yfe/ugaUVTz84EM8/uJCAhUan6RQAvUbN3LyKdV43YN8J381371mG/q1CLv9fbQ7/YReK+byaxs5r2A1tivNhAkn0tDQQFosqDSRqgAPLvwDf7x7Aex/TxyUA0wVDAblthsXSCKalhG1+VJUGxSjEKWUKKOlYfkqOWPCBEErKWCsGIIy9ZSJMm38JMGnpVRXCgqpPX2ybHpxuaCVGJRo7ZPcWkeOr62QeO+g3Hr9X+QLZg9RsesExA6KrHxxtRTPLpDMOUaG14XEKESDFOUXyLIli2X0sOEyvHyYlJQVyGmnTpCJp5wqZWVlUlZ2jBw7rEyW//1ZKSzKF6WUoJBjzimU/DmuZF2ArFm+XqK7rWiQtNhD03A//qiA8OqmFUTj3Xhxj6T2sOJgteHzVBc/+uV1XHzhHAYGUmRlFrGnq5uu7h4CoTDJwTiXXPhtfjX3evbG+hEEZSDp9BAbTJIUl5VrXiacIygMCjm8BqK7YrzTuRKtfTiOJlGYpOSyMK4FFTW0tLRjfJDpBgCNxqCUImActN/F77hs6/icRDxNUFyKLo0QL7b4/OD6NOu6X6a9cTee9tD7Yx/Shi898zwDGZ0EchMgEKlwYNAlu6wYyY5Dq0Osv5893VEq8vJQAY0FBOjZs4dELM4wfzZdFXsJduUSPiYOoT70xy6OTdCd3cnSpUsx1mCVRaMPIWCMYd22DfzmpAfILYlgyhXxDCFsitH5DtH+KLFYPzOmT2fS5Bq2N20jlUqTSCRobm5mymmTmDF9Kr2xGF40RUZpmKAehus6OMNTeEWGa6t+T2Pbe2i/exABfagbFA1bNnP2zGlIUuEYg4NHQUEB4UgGTr9hMD3Au+9/wDN/XsjDC+5nb7SXWCzKA/Pv5snHH2Xj5o30Sx9ONAIZfrJzc7AmhU9rguIwq24y9fUN4FlQ/8EDAwP9bKh/GzdoqGASgbAPqfCTbguTyusl7OQRCmVx/W03kT+ynFDEz9oXXmHN0lfIyc6hqLKC6+68lWA4TKbOJF7QQ7AbvEog22MYx2PcCBs2vUMyFd9PzV+oAaX2ze7H71zCSTWnsS21mkihIXtDMe4oQyyawriavLx8YsUxZl91GWOra1BY3m3YTLjaT+bOAsRNkoomCGUL/o3jKJj6Nn2lcFbxeSy6529fWFj2xT5kLzDGUFJSQtOGRkY2fYMZ9efTvLiHeN0nbLtjO4FCBy8aR9UpzHuGzg/3oMWQNy4T//EeAy+5qAxBdwUYPq+E8LJRVJ5dyD/PepTWkS2MHl9FW1vbkHkwpA09z6O9vZ37HrmPsX1VJJaG2DnnX2TsKsVTYFzAhjBZkNBCaXEJRaWF+FJ+BgpAWyFkAsTdPnKbh9N60VsMLnM5ofNkfvene2ltbT9sGB1xM9JaM2vWFTTu2kbpeEXzol34j0kxomI0NiuDHVfvJvTTAFsa30KU5YTxkxi8K0X5P/JQn+6ltbOFxGc+Sr+XQ/sWS3XO6by87CHi8eRh4/hLVzOtNah9RwIYAU8ZjAXPeChr0Afw8yyeAdfTePuLy2oBMQeLzUtb1BFeH0e9G/6v5N/W1McG8PFO6gAAAABJRU5ErkJggg==",
"iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAIdUlEQVRYw8WVeWyb5R3HP6/9+rVfH7HjI07cOGnitNA0R9MUSAtsdECBqlDWoVUIpgo0NrRpf0zs4NimgkCadmh/MG1soE6VmBASZylXzw16QJumOZu2iZM4SZ3DceLb8evj3R9RAmnSY9KkPX890vP9/b7f53fC//kI8xePhLocIKh8hbn8zNtcD+ZKfoV5UFVdA94yN1abjYHAID2nWq/p+I72GAUVPmsquiZ289b7cJe4CV66xMjYBIPdnQQVBKHMblXNxEkmCv/Vz3ccCjFZZiJbAFssy8lfP8r5Tz64qs1927fhsju40HGC7ot+ElgQhUSUdXXFVJS3LIDf+OTjq4ZzY3uCSDJJTqMlr9WQ1CtseOFVYkdKr5qSpJJGjUTQSgbWrbRyvHsGDbBAnrab0a9wElSW5s4joW567Qg7Pg0g5HOYIzMYswpmZRZNPoeoZNjxaYBNrx1Z1vaebffiKbbgKSsjpZWZUXQAiAD7O87QuK6ZWypX89TzL/HYzu2kIiE+P3pikaOR4CgJFTQ6H8nCXAnltVpIRQnF44xPTjIzNrqk+G7fvAl0eiqr15LLg7nIQcfAEACCR0LVO11YbCV0nuvhlz99Cr1OJTXSTX8ky5C1nqytFCk9xqySwli5BrllM5neC6y9904ieplQ61niF3vR5RKkAr0YJCOKXIYuMs7KaBc1Nh1Gbx2ZrMCFi/0MDPYTj0ySmQqhtWjZXV7hRRAEgpMh1OwssmwCjZZpYzmz5Q0YXKWYpQxFRgMlzjIsNjs3e0uIlLjRx2I4RaiUJcRcBknIobda0bp8aAxFyAUFs6ZAJJGhtfUUgWE/RoOE1WQgOhVGWxD1u32+co6d7mTX/RsZC/QxPDxKTHIiV2/A5PaSEwvkZCMlK3yUuT2U6LQYZD2zBiNajcBKJY3JJCNKRgpmB1GNHp0o4TBZ0agahv199LefRE2HaK7zUbfGx3Q8RX9wGjGZyQg9X55RAZo3NFPpdhAY9DMqpBkPhRAKegQJPKUuoqMTJAIjlLodeGrXIudymNNJorMK4b4LjE+EyWsl1KyCosaZVEANh7AIaZqqrVRWrcfpXUl33wA9X54hqSAsmoS1G1toqHRx00ozPTNaPvDDtN5JfdNqaitL0OZUgqEYU+OT5Ao5LGYzAPFEAlEjIuRzrKpwoitxcS4wSdfZi9gzU9zvg7XFeU4PJegMhDh38ovFk/DyPl+/fSdKkZbOgQmyCRW3dxX6+puw3riWu3wuxIkgH7z8Zwa7uwCoqqtn2xOPk6+s4ZA/RPR8D5mu00yM9KEzCzRUu5Fiedref3PJkFsUgZo1VvQ6iZ7O0JUGGt/6wz8RMyrjHW2kE2EAZLOD0sb15PQCR372yBVt1za4yGQV+nujCyLErwNks431KwzcaKjGFRZ5xX8cX8PtjM4W2Bzu51Zdmmd3P0t64w7ueWALm+t8ALR2+3ln3wHkk+/QqcAzZW6OOmooN2jwd37Ok75b+dxxCQC9wQREFzg185eggtB1OsDBNgt6ezG3P9gMgEu0ITtuINa0jeNZGWNsiiIdSM5ydJINnWRDcpZTpANjbIpnytzEmrYhO27AJdoAFshnxp30nBpalIJFEQgqCAy3qmcqGmn7Vy8Ax3USj/74e2h0eg58XAN7XqRlOoXm7aOcLZLmfhFTaJlOcQYo/su7lOklDL3nOfjeu2iBfF5FlW0Eh5du2EUCFkQc61D1BRNowOs2Ebw0TDo8xeqqEma37ODMgddxGe2MmTwAlCWDhFLT1G3ZQSw0gX94gEQ2O2cLDJ6eIqMJLLuklt1aVaJJXbP7j7S/8ORXHfL4c2Rm4ng33UOi8yAje19dZOPd9QTmhrsZOfEp+mILwT0vLbyt+80r9O5+isFc8toCqkSTKm59iC2/+BWpcArVUsyBeysAKN76GMHWw6zfvov6dAeGSD8As7YauuRG2t7fi2fDncx89A8AtnwyjBCfwegwcuB3L5L76K0lIjTLka9uaiYvm8nl8iRSs2w6GuaOPYcIth7mw6fniPxDcUKii5Dowj8Up+39vXz4dCPB1sPcsecQm46GSaRmyeXy5GUzq5uaEbc+RJVoWrRhl9QAgFQoMBSYoNRuwyga6OsfpNDVtghz5thRLHYrAPHpKJRULLz529vQ5G2sqvagyYkMBSaQC4XlqJYXEA/0Uqi4kbTdiTYyg5SMMFnspf7h77J/39/5U2UCXct6Cp45Uk1wmOxYO/v3Rah/+AeEbF5KkhFyEZm8xYoSHicX6L22gMFcUqj66C01dVMtktNNpKIOC0Z8Pg8V3kbOHcvz1zdseIMxNIZzRB15AKzhCxRmC4x4bFQ/tI4Nt92FbiRETJGJZ6DQe4LZvjZyp88tqQHt5Yoihezz4nh0t1RsAU8ttqoadDqBmZFRlJkMFm89l6JhhlUZ8ZatZFf4CExNkqvwUfntH2GwuNBmCxiLXRTMDqb7z5M+/h4Tn31xfV3w9YLU3/cdVjzwKCWr1qBNp9FrZEzlbvq/OEg+EmVlw80ADHWeQmuzUtNyN8nRCTKFNHlZZrKvl0v7Xifz8dvLkl9VwLwIgPq/vUl5hZf8VJK4kkAodlCxqg67eW4STicUhvu6UWfCWCQzWqeJ0eERun64cyG1V+K4qoCvi1hdnKfcYWE0HOfijJZ1b/4bu2/NnAB/L+07v7kEcy3y6xIwL8K66ye4SqtJhoOMvfZ7ABoP9QHQcdcqAMq+/3NMDg+h8QGie1++JjlcoQ0vJ7d84zZqH9xC+cYmpqezZNwOpl96eoEYwP7cb6l9ZCd2u47Rk2fpHjxL1WfH1P9ZBO7sClJUXkRWgv0m85LfVYkmdVsygU6B2GiMw/We64rAdQmYJ5i/X8nx9WAuP/8Bxz3Bdko7864AAAAASUVORK5CYII="];
const svg = path => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
const left = svg('M19 12H5m7-7-7 7 7 7');
const right = svg('M5 12h14m-7-7 7 7-7 7');
const trophy = svg('M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v2q0 5 4 5m10-7h4v2q0 5-4 5m-5 3v5m-4 1h8');
const joystick = svg('M8 6h8c3 0 4 2 5 6l1 5q0 4-4 1l-3-3H9l-3 3q-4 3-4-1l1-5q1-6 5-6ZM6 10.5h4M8 8.5v4m7-1h.1m2.5-2h.1');
const play = '<svg aria-hidden="true"><use href="#play"/></svg>';
const tag = '<small class="arc-tag">'+joystick+'Мини-игры</small>';
panel.querySelector('h3').insertAdjacentHTML('beforeend',tag);
document.querySelector('.rank .heading').insertAdjacentHTML('beforeend',tag);
panel.insertAdjacentHTML('beforeend',`
 <div class="arcade" hidden>
  <div class="arc-menu">
   <button class="arc-back">${left} Герои</button>
   <div class="arc-best">${trophy}<div></div></div>
  </div>
  <div class="arc-title">
   <canvas width="32" height="32" aria-hidden="true"></canvas>
   <div><small></small><h2 id="arc-title"></h2></div>
   <button class="arc-pause" aria-label="Пауза" title="Пауза (P)" hidden><svg><use href="#pause"/></svg></button>
  </div>
  <div class="arc-field">
   <canvas width="320" height="180" tabindex="0" aria-describedby="arc-hint"></canvas>
   <div class="arc-overlay" role="status" hidden><strong></strong><output></output></div>
  </div>
  <p id="arc-hint"></p>
  <div class="arc-row"></div>
 </div>`);
const el = selector => panel.querySelector(selector);
const view = el('.arcade'), field = el('.arc-field canvas'), row = el('.arc-row');
const overlay = el('.arc-overlay'), stopBtn = el('.arc-pause');
const {round, floor, sin, cos, PI, abs, min, max, random} = Math;
const clamp = (x,lo,hi) => min(hi,max(lo,x));
function surface(w,h){
 const s=document.createElement('canvas');
 s.width=w; s.height=h;
 s.setAttribute('aria-hidden','true');
 return s;
}
function setColors(node,g){
 node.style.setProperty('--tone',g.tone);
 node.style.setProperty('--edge',g.edge);
 node.style.setProperty('--tile',g.tile);
}
const W=320,H=180,TAU=PI*2;
let c;
function target(canvas){
 c=canvas.getContext('2d'); c.imageSmoothingEnabled=false;
}
function box(x,y,w,h,color){
 c.fillStyle=color; c.fillRect(round(x),round(y),round(w),round(h));
}
function blit(img,x,y,w=img.width,h=img.height){
 c.drawImage(img,round(x),round(y),round(w),round(h));
}
function oval(x,y,rx,ry,col){
 rx=round(rx);ry=max(1,round(ry));
 for(let j=-ry;j<=ry;j++){
  const half=round(rx*Math.sqrt(1-(j/ry)**2));
  box(x-half,y+j,2*half+1,1,col);
 }
}
function ring(x,y,r,scale,col,step=1,dot=1){
 const len=max(8,round(TAU*r));
 for(let i=0;i<len;i+=step){
  const a=TAU*i/len;
  box(x+r*cos(a),y+scale*r*sin(a),dot,dot,col);
 }
}
function spark(x,y,color,k=1){
 box(x-k*2,y,5*k,k,color);box(x,y-k*2,k,5*k,color);box(x,y,k,k,'#fff');
}
function sprite(rows,x,y,palette,s=1){
 rows.forEach((line,j)=>{
  for(let i=0;i<line.length;i++){
   const col=palette[line[i]];if(col)box(x+i*s,y+j*s,s,s,col);
  }
 });
}
const font=['75557','26227','71747','71717','55711','74717','74757','71111','75757','75717','02720','00020'];
function digits(v,x,y,color='#fff',s=2){
 for(const ch of String(v)){
  const glyph=font['0123456789+.'.indexOf(ch)];
  if(glyph)for(let i=0;i<5;i++)for(let j=0;j<3;j++)
   if(glyph[i] & (4>>j))box(x+s*j,y+s*i,s,s,color);
  x+=s*4;
 }
}
function gradient(y0,y1,colors){
 for(let y=y0;y<y1;y+=2){
  const p=(colors.length-1)*(y-y0)/(y1-y0),i=floor(p);
  const rgb=colors[i].map((v,j)=>round(v+(colors[i+1][j]-v)*(p-i)));
  box(0,y,W,2,'rgb('+rgb.join(',')+')');
 }
}
function rng(seed){
 return () => (seed=seed*16807%2147483647)/2147483647;
}
const portraits=games.map(()=>surface(32,32));
function loadIcon(id){
 const image=new Image(), art=portraits[id];
 image.onload=()=>{
  const ctx=art.getContext('2d');
  ctx.drawImage(image,0,0);
  // Only key out the white surround of the supplied Rubick sprite.
  if(id===2){
   const data=ctx.getImageData(0,0,32,32), pixels=data.data, stack=[0];
   while(stack.length){
    const p=stack.pop(),j=4*p;
    if(!pixels[j+3]||min(pixels[j],pixels[j+1],pixels[j+2])<210)continue;
    pixels[j+3]=0;stack.push(p-32,p+32,p-1,p+1);
   }
   ctx.putImageData(data,0,0);
  }
  preview(id);
  if(current===id){
   el('.arc-title canvas').getContext('2d').drawImage(art,0,0);
   if(mode!=='run')paint();
  }
 };
 image.src='data:image/png;base64,'+iconData[id];
}


// Landscapes are painted once. Playfields and menu cards share the same art.
const scenery=games.map((g,id)=>{
 const buf=surface(W,H), rnd=rng(413+id*57);
 target(buf);
 function ridge(base,h,col,seed){
  for(let x=0;x<W;x+=2){
   const y=floor(base+h*(sin(x*.048+seed)*.52+cos(x*.089+seed)*.24+sin(x*.17)*.09)+rnd()*2);
   box(x,y,2,H-y,col);
  }
 }
 function fir(x,y,h,col){
  box(x-1,y-h,3,h,col);
  for(let j=0;j<h-3;j+=2){
   const w=floor(j*.19+(j%8)*.6); box(x-w,y-h+j,2*w+1,2,col);
  }
 }
 function stars(n,ymax){
  for(let i=0;i<n;i++){
   const x=rnd()*W,y=rnd()*ymax;
   if(i%11===0)spark(x,y,'#b3b3fe');else box(x,y,1,1,'#e1ddff');
  }
 }
 function clouds(n,ymax,col){
  for(let i=0;i<n;i++){
   const x=rnd()*W,y=rnd()*ymax,w=8+rnd()*28;
   box(x,y,w,2,col);box(x+w*.3,y-2,w*.5,2,col);box(x-10,y+3,w*.5,1,col);
  }
 }
 function moon(x,y,r,colors){
  colors.forEach((v,i)=>oval(x,y,r+6*(colors.length-i-1),r+6*(colors.length-i-1),v));
 }
 if(id===0){
  gradient(0,84,[[62,25,57],[207,57,51],[255,166,57],[255,221,97]]);
  moon(214,49,21,['#ff7137','#ffab3d','#ffec93']);
  clouds(24,56,'#ffa05283');
  ridge(48,22,'#bb373a',.6);ridge(55,23,'#76253c',1);
  // Basalt needles and glowing lava streams.
  for(let x=0;x<W;x+=6){
   const h=6+round(rnd()*18+14*cos(x*.042));
   box(x,73-h,7,h+18,'#441932');box(x,73-h,7,2,'#de4e36');
   if(rnd()<.48)box(x+1,75-h,2,h,'#ff853b');
  }
  gradient(73,H,[[250,75,31],[255,165,44],[219,40,44]]);
  for(let i=0;i<190;i++)box(rnd()*320,74+rnd()*103,2+rnd()*16,2,rnd()<.5?'#ffcd56':'#b83232');
  for(let y=51;y<=174;y++){
   const w=round(149*Math.sqrt(max(0,1-((y-112)/62)**2)))+round(rnd()*3);
   box(160-w,y,2*w,7,'#36172a');
   box(160-w+2,y,2*w-4,2,'#582235');
  }
  oval(160,111,144,60,'#462034');
  for(let i=0;i<530;i++){
   const a=rnd()*TAU,r=Math.sqrt(rnd());
   const x=157+139*r*cos(a),y=110+59*r*sin(a);
   box(x,y,1+rnd()*8,1+rnd()*3,rnd()<.5?'#552239':'#34182c');
  }
  for(let i=0;i<12;i++){
   const a=i/12*TAU;
   let x=160+142*cos(a),y=110+60*sin(a);
   for(let j=0;j<20;j++){
    box(x,y,4,2,j<6?'#ff8440':j<12?'#c13737':'#2c1628');
    x-=cos(a)*2+rnd()*4-2;y-=sin(a)+rnd()*2-1;
   }
  }
 }else if(id===1){
  gradient(0,H,[[13,12,56],[57,39,128],[139,76,193],[255,143,179]]);
  stars(130,100);
  moon(232,51,23,['#704fc1','#a083f4','#fff1d2']);
  for(let i=0;i<10;i++)oval(223+rnd()*18,40+rnd()*23,1+rnd()*3,2,'#f8d3c4');
  clouds(26,104,'#cc9bff66');
  ridge(117,33,'#6948a2',2);
  for(let i=0;i<23;i++){
   const x=rnd()*W, y=84+rnd()*55, w=8+floor(rnd()*10);
   box(x,y,w,90,'#342c79');
   for(let j=0;j<w+10;j+=2)box(x-2+floor(j/2*.8),y-j,w+4-floor(j/2*.8)*2,2,'#342c79');
   box(x+w/2,y-w-14,1,18,'#342c79');
   for(let j=0;j<3;j++)box(x+4,y+j*10,2,4,'#e391d9');
  }
  ridge(135,25,'#281e58',4);
  for(let i=0;i<40;i++)fir(rnd()*W,178,20+rnd()*45,'#1c194c');
  ridge(162,22,'#12132e',3);
 }else if(id===2){
  gradient(0,H,[[7,27,42],[10,93,95],[78,216,157],[13,33,49]]);
  moon(156,62,18,['#248277','#49b494','#a9f6b6']);
  stars(70,80);
  ridge(92,36,'#1f6869',1);
  for(let i=0;i<42;i++)fir(rnd()*W,138,rnd()*72+15,'#12505a');
  for(let x of [6,35,78,225,270,308]){
   const y=25+floor(rnd()*50);
   box(x,y,10,140,'#113c48');box(x+8,y,2,140,'#338781');
   box(x-3,y-4,16,6,'#123844');box(x-3,y-4,16,2,'#46bc87');
   box(x+3,y+8,2,8,'#75ffc0');
  }
  for(let j=0;j<2;j++)for(let i=0;i<180;i++){
   const x=rnd()*135,y=rnd()*40*(1-x/140);
   oval(j?320-x:x,y,4+rnd()*10,2+rnd()*6,i<90?'#116159':'#0a2939');
   if(i%15===0)box(j?320-x:x,y,1,rnd()*38,'#1d6959');
  }
  gradient(120,H,[[44,152,138],[12,37,56]]);
  for(let i=0;i<170;i++)box(rnd()*W,120+rnd()*60,1+rnd()*20,1,'#68ffbd50');
  for(const x of [2,238]){
   for(let i=0;i<5;i++){
    box(x+i*16,130,15,50,'#092131');box(x+i*16,130,13,12+rnd()*18,'#173846');
   }
   box(x-2,128,82,5,'#4ba77e');box(x-2,128,82,2,'#a8fcb6');
   for(let i=0;i<19;i++)box(x+rnd()*76,131,3,rnd()*16,'#226551');
  }
 }else{
  gradient(0,96,[[19,19,70],[85,49,149],[246,82,144],[255,174,79]]);
  stars(60,48);clouds(22,65,'#fe98cc66');
  for(let dy=-33;dy<=33;dy++){
   if(dy>0&&dy%6<1+dy/16)continue;
   const w=round(Math.sqrt(1089-dy*dy));
   box(160-w,57+dy,2*w,1,dy<-8?'#fff39c':dy<8?'#ffcb71':'#ff975f');
  }
  ridge(80,18,'#843579',.4);
  for(const side of [0,1])for(let i=0;i<28;i++){
   const d=rnd()*128,x=side?181+d:129-d,y=86-d*.5*rnd(),w=floor(rnd()*12+5);
   box(x,y,w,100-y,'#191943');box(x,y,w,1,'#f76cbf');box(x+2,y-6,1,6,'#363370');
   for(let j=y+4;j<90;j+=5){
    if(rnd()<.6)box(x+2,j,2,2,'#85c4ff');
    if(rnd()<.3)box(x+w-4,j,2,2,'#fc85cb');
   }
  }
  gradient(91,H,[[41,37,92],[13,11,45]]);
  for(let i=-16;i<=16;i++)for(let y=92;y<H;y++)box(160+i*(y-86)*.52,y,1,1,'#863899');
 }
 return buf;
});
const choices=names.map((name,i)=>{
 const b=document.createElement('button'), game=games[i];
 b.className='pick'; setColors(b,game);
 const label=document.createElement('small');
 label.textContent=game.title;
 const start=document.createElement('i');start.innerHTML=play;
 b.setAttribute('aria-label',name.textContent+' — '+game.title);
 name.replaceWith(b);
 b.append(surface(144,48),name,label,start);
 b.onclick=()=>openGame(i);
 return b;
});
function preview(i){
 const art=choices[i].querySelector('canvas'), color=games[i].tone;
 target(art);
 const sx=[0,66,16,16][i], sy=[4,6,6,4][i];
 c.drawImage(scenery[i],sx,sy,272,91,0,0,144,48);
 box(0,0,144,48,'#0e071420');
 oval(72,24,24,23,'#100d2277');oval(72,24,21,21,'#120e23a0');
 ring(72,24,21,1,color,4);
 for(const [x,y] of [[37,12],[108,29],[101,10],[45,32]])spark(x,y,color);
 blit(portraits[i],54,6,36,36);
}


let mode='menu', current=-1, game, t, hp, score, best, hurt, frame, last, effects;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function recordKey(){return 'darksoul.arcade.v1.'+current}
function showBest(){el('.arc-best div').textContent='Рекорд · '+best}
function points(n,x,y){
 score+=n;
 if(score>best){
  best=score;showBest();
  try{localStorage.setItem(recordKey(),String(best))}catch{}
 }
 if(y!=null)effects.push({v:'+'+n,x:clamp(x,14,300),y,life:.74});
}
function burst(x,y,col,n=14){
 for(let i=0;i<n;i++){
  const a=random()*TAU,r=15+random()*54;
  effects.push({x,y,vx:r*cos(a),vy:r*sin(a),col,life:.22+random()*.32});
 }
}
function damage(x,y){
 if(hurt>0||hp<=0)return;
 hp--;hurt=1;burst(x,y,'#ff5773',22);
}
function hero(x,y,size){
 if(hurt>0&&floor(hurt*12)%2&&!reduced.matches)c.globalAlpha=.4;
 blit(portraits[current],x-size/2,y-size/2,size,size);
 c.globalAlpha=1;
}
function paint(){
 target(field);
 blit(scenery[current],0,0);
 game.draw();
 for(const e of effects){
  if(e.v){
   digits(e.v,e.x-e.v.length*4+1,e.y+1,'#130e25');
   digits(e.v,e.x-e.v.length*4,e.y,'#fffdae');
  }else box(e.x,e.y,e.life>.25?3:2,2,e.col);
 }
 if(hurt>.74){
  box(0,0,W,2,'#ff5a72');box(0,178,W,2,'#ff5a72');
  box(0,0,2,H,'#ff5a72');box(318,0,2,H,'#ff5a72');
 }
 box(6,5,55,20,'#100d24c9');
 for(let i=0;i<3;i++)sprite(['.11.11.','1211111','1111111','.11111.','..111..','...1...'],10+i*17,9,
   hp>i?{1:'#ff4f72',2:'#ffc2ce'}:{1:'#564964',2:'#726580'},2);
 const num=String(score).padStart(5,'0');
 box(304-num.length*8,5,10+num.length*8,20,'#100d24c9');
 digits(num,310-num.length*8,10);
}
// Some embedded browsers throttle animation frames even with the dialog visible.
// Use a single timer, integrate real elapsed time and stop on blur or close.
function schedule(){
 frame=setTimeout(()=>tick(performance.now()),16);
}
function tick(now){
 if(mode!=='run')return;
 let delta=clamp((now-last)/1000,0,.09);
 last=now;
 while(delta>0&&hp>0){
  const dt=min(delta,1/90); delta-=dt;
  t+=dt;hurt=max(0,hurt-dt);
  game.step(dt);
  for(const p of effects){
   p.life-=dt;
   if(p.v)p.y-=dt*26;
   else{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*95}
  }
 }
 effects=effects.filter(p=>p.life>0);
 paint();
 if(!hp)finish();else schedule();
}
function command(text,icon,shortcut,action){
 const button=document.createElement('button');
 button.className='arc-action';
 button.innerHTML=icon+text+'<kbd>'+shortcut+'</kbd>';
 row.append(button);
 if(action===start){
  button.onclick=start;
 }else{
  button.onpointerdown=e=>{
   if(e.button===0){e.preventDefault();action()}
  };
  button.onclick=e=>{if(e.detail===0)action()};
 }
}
function reset(){
 t=0;hp=3;score=0;hurt=0;effects=[];game=games[current].make();
}
function openGame(i){
 current=i;mode='ready';best=0;
 try{best=Number(localStorage.getItem(recordKey()))||0}catch{}
 const info=games[i];
 showBest();setColors(view,info);reset();
 el('.arc-title small').textContent=names[i].textContent;
 el('#arc-title').textContent=info.title;
 field.setAttribute('aria-label',info.title);
 panel.setAttribute('aria-labelledby','arc-title');
 target(el('.arc-title canvas'));c.clearRect(0,0,32,32);blit(portraits[i],0,0);
 el('#arc-hint').textContent=info.hint;
 panel.classList.add('in-game');
 overlay.hidden=true;stopBtn.hidden=true;view.hidden=false;
 row.replaceChildren();command('Играть',play,'Пробел',start);
 panel.scrollTop=0;paint();row.firstChild.focus({preventScroll:true});
}
function start(){
 if(mode==='run'||mode==='menu')return;
 if(mode!=='pause')reset();
 overlay.hidden=true;stopBtn.hidden=false;mode='run';
 row.replaceChildren();
 if(current===3){
  command('Влево',left,'←',()=>act(-1));command('Вправо',right,'→',()=>act(1));
 }else command(games[current].action,'','Пробел',()=>act(0));
 field.focus({preventScroll:true});
 last=performance.now();schedule();
}
function act(direction){
 if(mode!=='run')return;
 game.act(direction);
 paint();
 if(!hp)finish();
}
function finish(paused=false){
 if(mode!=='run')return;
 mode=paused?'pause':'over';clearTimeout(frame);
 stopBtn.hidden=true;overlay.hidden=false;
 el('.arc-overlay strong').textContent=paused?'Пауза':'Игра окончена';
 el('.arc-overlay output').textContent='Счёт · '+score;
 row.replaceChildren();
 command(paused?'Продолжить':'Ещё раз',play,'Пробел',start);
 row.firstChild.focus({preventScroll:true});
}
function exitGame(){
 if(mode==='menu')return;
 clearTimeout(frame);
 const b=choices[current];
 mode='menu';current=-1;game=null;
 panel.setAttribute('aria-labelledby','game-title');
 view.hidden=true;panel.classList.remove('in-game');
 if(panel.open)b.focus({preventScroll:true});
}
el('.arc-back').onclick=exitGame;
panel.addEventListener('close',exitGame);
stopBtn.onclick=()=>finish(true);
window.addEventListener('blur',()=>finish(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)finish(true)});
field.onpointerdown=e=>{
 if(e.button!==0)return;
 e.preventDefault();
 if(mode!=='run'){start();return}
 const b=field.getBoundingClientRect();
 act(e.clientX<b.left+b.width/2?-1:1);
};
panel.addEventListener('keydown',e=>{
 if(mode==='menu'||e.altKey||e.ctrlKey||e.metaKey)return;
 const key=e.code;
 if(key==='Escape'){
  e.preventDefault();exitGame();return;
 }
 if(key==='Space'&&e.target.closest('.close,.arc-back,.arc-pause'))return;
 const dir=key==='ArrowLeft'||key==='KeyA'?-1:key==='ArrowRight'||key==='KeyD'?1:0;
 if(!dir&&key!=='Space'&&key!=='KeyP'&&!(key==='Enter'&&e.target===field))return;
 e.preventDefault();
 if(e.repeat)return;
 if(key==='KeyP'){if(mode==='pause')start();else finish(true);return}
 if(mode!=='run'){if(!dir)start();return}
 if(current===3){if(dir)act(dir)}
 else if(!dir)act(0);
});


// Earthshaker. Distances use the ground plane, projected to a low ellipse.
function earth(){
 const x=160,y=110,R=68,S=.64, mobs=[];
 let wave=0,next=2.65,cool=0;
 function summon(angle,r,speed){
  mobs.push({a:angle,r,v:speed,phase:random()*TAU});
 }
 for(const a of [-.65,2.4,3.55])summon(a,98,36);
 const slime=['...11111...','..1222221..','.122222221.','12232323221','12232323221','12222222221','.144444441.','..1111111..'];
 function pos(m){return [x+cos(m.a)*m.r,y+sin(m.a)*S*m.r]}
 return {
  step(dt){
   cool=max(0,cool-dt);next-=dt;
   if(next<=0){
    wave++;const a=wave*2.37, n=min(6,2+floor(random()*2+wave/5));
    const speed=min(67,36+wave*1.25);
    for(let i=0;i<n;i++)summon(a+TAU*i/n,100+random()*11,speed);
    next=max(1.34,2.45-wave*.06);
   }
   for(let j=mobs.length-1;j>=0;j--){
    const m=mobs[j];m.r-=dt*m.v;
    if(m.r<=21){mobs.splice(j,1);damage(x,y)}
   }
  },
  act(){
   if(cool>0)return;
   cool=1.12;let count=0;
   for(let j=mobs.length-1;j>=0;j--){
    if(mobs[j].r>R)continue;
    burst(...pos(mobs[j]),'#ffe376');mobs.splice(j,1);count++;
   }
   if(count)points(10*count*count,x,y-37);
  },
  draw(){
   for(let i=0;i<38;i++){
    const u=(i*271)%W,v=H-((i*37+t*(12+i%6))%180);
    box(u,v,1,2,i%3?'#ff8b38':'#ffce60');
   }
   oval(x,y,R,R*S,cool?'#15112166':'#ffa32820');
   ring(x,y,R,S,cool?'#d36348':'#ffbe55',1,2);
   ring(x,y,R-6,S,cool?'#ab4550':'#ffca65',6);
   for(let j=0;j<8;j++){
    const a=TAU*j/8;
    const px=x+R*cos(a),py=y+S*R*sin(a);
    box(px-2,py-2,5,5,'#893a36');box(px-1,py-1,3,3,cool?'#ce6559':'#ffef9f');
   }
   if(cool>.78){
    const r=(1.12-cool)*216;
    ring(x,y,r,S,'#ffb24c',1,3);ring(x,y,r*.84,S,'#fff0ae',3,2);
    for(let i=0;i<14;i++){
     const a=TAU*i/14;
     box(x+r*cos(a),y+S*r*sin(a)-sin(r*.043)*9,4,5,'#f57836');
    }
   }
   oval(x,y+3,18,6,'#21152b');
   hero(x,y-10-(cool>.9?sin((1.12-cool)*14)*5:0),34);
   box(x-17,y+11,34,6,'#281522');
   box(x-16,y+12,32*max(0,1-cool/1.12),4,cool?'#ff824e':'#ffe386');
   for(const m of mobs){
    const [u,v]=pos(m), inside=m.r<=R;
    oval(u,v+2,10,3,'#21152b99');
    sprite(slime,u-11,v-14-abs(sin(t*6+m.phase))*4,
     {1:inside?'#fff5b2':'#240f32',2:inside?'#ff672d':'#c454b0',3:'#2c0e35',4:inside?'#ba2d39':'#762f80'},2);
   }
  }
 };
}

function flight(){
 const X=67;let y=89,vy=-44,dist=0,n=0;
 const gates=[];
 function add(x){
  const center=n===0?94:clamp(gates[gates.length-1].cy+(random()-.5)*68,59,126);
  gates.push({x,cy:round(center),half:max(30,45-floor(n/3)),taken:false,hit:false,passed:false});
  n++;
 }
 add(194);add(337);
 function tower(x,edge,s){
  x=round(x);
  const a=s===1?edge:edge-160;
  box(x,a,30,160,'#101331');box(x+2,a,26,160,'#312558');
  box(x+3,a,3,160,'#574384');box(x+20,a,6,160,'#211946');
  for(let j=0;j<17;j++){
   const h=edge+s*(6+j*10);
   box(x+1,h,28,2,'#19163b');box(x+7+j%2*13,h,2,10*s,'#19163b');
   if(j%4===2){box(x+10,h-7,8,13,'#0e1028');box(x+12,h-5,4,9,'#eba1ff')}
  }
  box(x-3,edge,36,s*8,'#0d0c29');
  box(x-2,edge,34,s*2,'#f196ff');box(x,edge+3*s,30,2*s,'#7c5fc4');
 }
 return {
  act(){vy=-115;burst(X-7,y+6,'#9b95ff',4)},
  step(dt){
   dist=dt*min(110,66+t*1.15);
   vy=min(165,vy+345*dt);y+=vy*dt;
   if(y<10||y>170){damage(X,y);y=clamp(y,13,166);vy=y<20?66:-124}
   for(const g of gates){
    g.x-=dist;const dx=g.x+15-X;
    if(!g.hit&&abs(dx)<25&&abs(y-g.cy)>g.half-9){
     g.hit=true;damage(X,y);y=g.cy;vy=-40;
    }
    if(!g.taken&&!g.hit&&abs(dx)<16&&abs(y-g.cy)<17){
     g.taken=true;burst(X,y,'#ffe49b');points(25,X,y-24);
    }
    if(!g.passed&&dx<-25){
     g.passed=true;
     if(!g.hit)points(10);
    }
   }
   if(gates[0].x<-38)gates.shift();
   if(gates[gates.length-1].x<205)add(gates[gates.length-1].x+143);
  },
  draw(){
   for(let j=0;j<16;j++)box(W-(j*77+t*28)%W,30+j*9,2+j%3,1,'#eee0ff8c');
   for(const g of gates){
    tower(g.x,g.cy-g.half,-1);tower(g.x,g.cy+g.half,1);
    if(!g.taken&&!g.hit){
     const u=g.x+15,v=g.cy+sin(t*3)*2;
     oval(u,v,13,13,'#ffcf6533');
     sprite(['...22..','..21...','.21....','.21....','.211...','..211.2','...222.'],u-8,v-7,{1:'#ffcc5e',2:'#fff9a4'},2);
     spark(u+6,v-6,'#ffdb67');
    }
   }
   for(let j=0;j<8;j++)box(X-13-j*5,y+sin(j*.8+t*4)*3-j*vy*.008,4-j*.38,3,'#ae88ff');
   const flap=sin(t*13);
   for(const side of [-1,1])for(let i=0;i<14;i++){
    const top=y-5-i*(.44+flap*.69);
    box(X+side*(8+i),top,2,14-i*.65+sin(i)*1.8,'#211457');
    box(X+side*(8+i),top,2,2,'#9979ff');
   }
   oval(X,y,14,14,'#b59ff244');hero(X,y,26);
  }
 };
}

// Rubick. The verdict is fixed at input time, independent of the return animation.
function steal(){
 const zone=112, y=87;
 let x=233,phase='in',wait=0,roundNo=0,streak=0,perfect=false;
 let speed=102,margin=26,color='#fe85ad',flash=0;
 function cast(){
  roundNo++; x=236; phase='in';perfect=false;
  color=['#f883ff','#ffad60','#78dfff','#ff7583'][roundNo%4];
  speed=min(204,103+roundNo*3+random()*28);
  margin=max(16,26-floor(roundNo/2));
 }
 function miss(){
  damage(x,y);phase='miss';streak=0;wait=1.04;
 }
 return {
  act(){
   if(phase!=='in')return;
   if(abs(x-zone)>margin){miss();return}
   perfect=abs(x-zone)<=margin*.33;
   streak++;phase='out';burst(x,y,'#caff83');
   points((perfect?2:1)*(10+min(5,streak-1)*2),x,y-28);
  },
  step(dt){
   flash=max(0,flash-dt);
   if(phase==='in'){
    x-=speed*dt;
    if(x<zone-margin)miss();
   }else if(phase==='out'){
    x+=310*dt;
    if(x>=263){
     phase='charge';wait=.45+random()*.55;flash=.24;
     burst(266,y,'#a2ff7b',22);
    }
   }else if((wait-=dt)<=0)cast();
  },
  draw(){
   for(let i=0;i<24;i++)box((13*i+sin(i+t)*7+W)%W,55+sin(i*3+t)*52,2,2,'#b6ffaa');
   const bob=sin(t*3)*3;
   oval(44,127,21,4,'#082935');
   hero(44,97+bob,43);
   const foe=267+flash*26;
   oval(267,127,19,4,'#082935');
   sprite(['.....11111....','....122221....','...122321.....','..12233321....','..120000021...','.1204004021...','.1200000021...','..12222221....','.2123333212...','220123321022..','...123321.....','..12333321....','.1222112221...','11.11..11.11..'],foe-18,72-bob,
    {0:'#140f27',1:'#360e39',2:flash?'#fff':'#9e2451',3:'#ec4d69',4:'#ffde88'},3);
   box(65,y-3,184,7,'#102b3e');box(66,y,182,1,'#96acb9');
   for(let i=0;i<18;i++)box(68+i*10,y,1,3,'#629689');
   const mark=phase==='miss'?'#ff6980':'#92ff7c';
   box(zone-margin,y-17,2*margin+1,35,'#082932b8');
   box(zone-margin/3,y-17,2*margin/3,35,'#b1fd8560');
   for(const s of [-1,1]){
    box(zone+s*margin-1,y-17,2,35,mark);
    box(zone-margin,y+s*17,2*margin,2,mark);
    box(zone-3,y+s*22,7,2,mark);
   }
   if(phase==='in'||phase==='out'){
    const out=phase==='out', col=out?'#c2ff66':color;
    for(let j=1;j<=6;j++)box(x+(out?-1:1)*j*4,y-2+sin(j+t*20)*2,6,6-j*.72,col);
    oval(x,y,11,11,col+'55');oval(x,y,8,8,col);oval(x,y,4,4,'#ffffe6');
    spark(x-1,y-1,'#fff',2);
   }else if(phase==='charge')spark(242,y,'#ff9cf6',3);
  }
 };
}

// Spirit Breaker. Project three lanes onto a moving road.
function race(){
 let lane=0,offset=0,travel=0,charge=0,turbo=0,metres=0;
 const gates=[];
 function generate(z,bolt){
  const free=floor(random()*3)-1;
  gates.push({z,free,bolt,hit:false,rocks:[-1,0,1].filter(l=>l!==free&&(t>15||random()>.5))});
  const g=gates[gates.length-1];
  if(!g.rocks.length)g.rocks.push(free===0?1:0);
 }
 gates.push({z:.34,free:0,bolt:true,hit:false,rocks:[-1]});
 generate(.83,false);
 const lightning=['...112','..112.','.112..','111111','22112.','..12..','.12...','12....'];
 const rock=['...11111....','..1222331...','.122333331..','.1233343311.','12333444431.','133344433341','134444344441','111111111111'];
 const depth=z=>1/(1+3.4*z), project=p=>76+74*p;
 return {
  act(dir){lane=clamp(lane+dir,-1,1)},
  step(dt){
   const speed=(.38+min(.34,t*.007))*(turbo>0?1.4:1);
   turbo=max(0,turbo-dt);
   travel+=dt*speed;
   const distance=floor(travel*24);
   if(metres<distance){points(distance-metres);metres=distance}
   offset+=clamp(lane-offset,-dt*11,dt*11);
   for(const g of gates){
    g.z-=dt*speed;
    if(g.z>0||g.hit)continue;
    g.hit=true;
    const px=160+lane*78;
    if(g.rocks.includes(lane)){
     if(turbo>0){
      burst(px,145,'#6df4ff',21);points(30,px,114);
     }else damage(px,144);
    }else if(g.free===lane&&g.bolt){
     burst(px,145,'#ffec70');points(20,px,110);
     if(++charge===3){charge=0;turbo=4}
    }
   }
   if(gates[0].z<-.15)gates.shift();
   if(gates[gates.length-1].z<.56)generate(gates[gates.length-1].z+.49,random()>.2);
  },
  draw(){
   for(let y=89;y<H;y++){
    const p=(y-76)/74;
    const z=(1/p-1)/3.4, w=117*p;
    box(160-w,y,2*w,1,turbo?'#143d61':'#242043');
    const strip=floor((z+travel)*12)%2;
    for(const s of [-1,1]){
     box(160+s*w,y,round(p*9)*s,1,strip?'#f35190':'#eee0f4');
     box(160+s*w,y,s,1,'#ffcefc');
     if(strip)box(160+s*39*p,y,s*max(1,p*3),1,'#ddd7ef');
    }
   }
   for(let j=0;j<7;j++){
    const p=depth(((j*.21+1.47-travel%1.47)%1.47)-.1),y=project(p);
    for(const side of [-1,1]){
     const x=160+side*144*p;
     box(x,y-48*p,4*side*p,48*p,'#151430');
     box(x,y-52*p,side*6*p,28*p,'#d440a3');
     box(x,y-52*p,side*3*p,26*p,'#ffb4db');
    }
   }
   for(let j=gates.length-1;j>=0;j--){
    const g=gates[j]; if(g.hit)continue;
    const p=depth(g.z),y=project(p);
    for(const l of g.rocks){
     const x=160+l*78*p;
     oval(x,y,23*p,4*p,'#0c102c');
     c.save();c.translate(round(x),round(y));c.scale(p*(2.5+.9*p),p*(2.5+.9*p));
     sprite(rock,-6,-8,{1:'#170e2f',2:'#fc7b92',3:'#8f4970',4:'#4d2e5e'});c.restore();
    }
    if(g.bolt){
     const x=160+g.free*78*p;
     oval(x,y-17*p,19*p,19*p,'#ffce463b');
     c.save();c.translate(round(x),round(y-16*p+sin(t*6)*2));c.scale(p*(2.5+1.3*p),p*(2.5+1.3*p));
     sprite(lightning,-3,-4,{1:'#fffa95',2:'#ffab28'});c.restore();
    }
   }
   const x=160+offset*78;
   oval(x,162,24,6,'#0b0925');
   for(let i=0;i<9;i++){
    const dx=(i-4)*4;
    box(x+dx,146,3,(turbo?32:18)+sin(i*6+t*32)*7,turbo?'#33e0ff':'#5488ff');
   }
   if(turbo){
    ring(x,144,26,1,'#9bfff2',1,2);
    for(let i=0;i<16;i++)box((i*73)%W,90+(i*32+t*174)%90,1,14,'#6cfbff');
   }
   hero(x,144+sin(18*t),39);
   box(124,5,72,20,'#100d24c9');
   for(let i=0;i<3;i++)sprite(lightning,133+i*21,7,i<charge||turbo?
    {1:'#fffd93',2:'#ffb335'}:{1:'#5a527c',2:'#3c395d'},2);
   if(turbo)box(124,25,72*turbo/4,3,'#9affff');
  }
 };
}

games.forEach((g,i)=>{preview(i);loadIcon(i)});
if(location.hash==='#dota'&&!document.querySelector('dialog[open]'))panel.showModal();
})();
