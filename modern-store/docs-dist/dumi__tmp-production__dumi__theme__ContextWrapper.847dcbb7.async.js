'use strict';
(self.webpackChunkr_store = self.webpackChunkr_store || []).push([
  [923],
  {
    42789: function (D, o, e) {
      e.r(o),
        e.d(o, {
          default: function () {
            return S;
          },
        });
      let p = e(48305),
        y = e.n(p),
        n = e(75271),
        r = e(8299),
        C = e(22217),
        x = e(57944),
        a = null,
        s = e(3185),
        T = e(52676),
        l = {},
        i = {
          name: 'modern-store',
          description: 'react store',
          version: '0.0.1',
          license: 'MIT',
          authors: ['zzengcurry@gmail.com'],
        },
        u = 'browser',
        d = void 0,
        m = {
          footer:
            'Copyright \xA9 2025 | Powered by <a href="https://d.umijs.org" target="_blank" rel="noreferrer">dumi</a>',
          prefersColor: { default: 'light', switch: !0 },
          nprogress: !0,
          lastUpdated: !0,
          logo: '/logo-fill_100.png',
          name: 'modern-store',
          nav: {
            'zh-CN': [{ title: '\u6307\u5357', link: '/guides' }],
            'en-US': [{ title: 'Guide', link: '/en-US/guides' }],
          },
        },
        v = !0;
      function S() {
        let j = (0, r.pC)(),
          E = (0, n.useState)(!1),
          c = y()(E, 2),
          f = c[0],
          g = c[1],
          h = (0, n.useRef)(r.m8.location.pathname);
        (0, n.useEffect)(function () {
          return r.m8.listen(function (t) {
            t.location.pathname !== h.current &&
              ((h.current = t.location.pathname),
              document.documentElement.scrollTo(0, 0));
          });
        }, []);
        let z = n.useMemo(
          function () {
            let t = {
              pkg: i,
              historyType: u,
              entryExports: l,
              demos: null,
              components: a,
              locales: s.k,
              loading: f,
              setLoading: g,
              hostname: d,
              themeConfig: m,
              _2_level_nav_available: v,
            };
            return (
              Object.defineProperty(t, 'demos', {
                get: function () {
                  return (
                    (0, C.Kp)(
                      !1,
                      '`demos` return empty in latest version, please use `useDemo` instead.',
                    ),
                    {}
                  );
                },
              }),
              t
            );
          },
          [i, u, l, a, s.k, f, g, d, m, v],
        );
        return (0, T.jsx)(x.D.Provider, { value: z, children: j });
      }
    },
  },
]);
