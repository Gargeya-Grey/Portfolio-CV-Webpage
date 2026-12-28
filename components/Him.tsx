/**
 * The eyes, narrow and dark as in his smile (owner, 28 Dec 2026: with wide openings, bright whites and small pupils
 * they stared). The irises move behind the openings; the lash line lies over them. In a blink the lid slides down
 * from the fold that the print already has, over the whole dark socket. components/Poster.tsx times it.
 */
const EYES = [
  { id: "eye-left", x: 786, y: 489, d: "M742,499C755,485 772,480 789,479C807,480 821,486 834,495C814,500 796,501 776,500Z", lash: "M738,498C754,484 772,479 789,478C808,479 822,485 836,494", socket: "M714,508C738,488 764,473 794,472C820,473 838,486 853,503C815,501 770,502 714,508Z", lid: "M700,420H870V498C815,496 760,497 700,506Z", edge: "M700,506C760,497 815,496 870,498" },
  { id: "eye-right", x: 1017, y: 487, d: "M975,495C987,483 1003,479 1018,478C1036,478 1050,484 1063,493C1043,498 1010,498 992,497Z", lash: "M970,493C985,481 1003,477 1018,476C1038,476 1052,483 1066,492", socket: "M947,500C966,483 988,473 1008,472C1040,473 1064,486 1086,506C1060,499 1000,499 947,500Z", lid: "M930,420H1100V506C1050,494 990,493 930,496Z", edge: "M930,496C990,493 1050,494 1100,506" },
];
const BOX = "0 0 2256 3008";

/**
 * The portrait: a linocut, drawn once and cut into vector parts that move on their own. From back to front: the
 * inside of the hood, the head with its eyes, the hoodie, the two cords, and the shade of the evening. The head
 * turns and the eyes look to --look-x and --look-y (-1 to 1); the cords swing with --sway. components/Poster.tsx sets them.
 * Inside each file the inks are printed one after the other, dark to light, when the page opens.
 */
export default function Him() {
  return (
    <div className="him" data-vt="face" role="img" aria-label="Linocut portrait of Gargeya Sharma, smiling, in a dark hoodie with a backpack and a camera">
      <svg viewBox={BOX} aria-hidden="true">
        <path fill="#1c1915" d="M1201,860c-7,29-16,59-24,88c-5,16-8,34-15,49c-9,22-150,221-162,228c-9,5-21,5-30,7c-15,2-31,8-45,8c-17,1-39-10-55-16c-9-3-21-6-30-11c-12-8-66-60-71-72c-5-13-7-87-8-106c-2-35-4-70-6-105c-1-21-3-41-3-62c76-3,152-3,228-5c74-1,147-3,221-3Z" />
      </svg>
      <div className="him-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/him-head.svg?v=2" alt="" width={2256} height={3008} fetchPriority="high" />
        <svg viewBox={BOX} aria-hidden="true">
          {EYES.map((eye) => (
            <g key={eye.id}>
              <clipPath id={eye.id}><path d={eye.d} /></clipPath>
              <path fill="#e2bd98" d={eye.d} />
              <g clipPath={`url(#${eye.id})`}>
                <g className="iris">
                  <circle cx={eye.x} cy={eye.y} r="23" fill="#1c1915" />
                  <path fill="#6b4530" d={`M${eye.x - 14},${eye.y + 5}a15,15 0 0 0 28,0q-14,7 -28,0Z`} />
                  <circle cx={eye.x + 8} cy={eye.y - 3} r="4" fill="#f3e4cc" />
                </g>
                <path d={eye.lash} fill="none" stroke="#1c1915" strokeWidth="7" />
              </g>
              <clipPath id={`${eye.id}-socket`}><path d={eye.socket} /></clipPath>
              <g clipPath={`url(#${eye.id}-socket)`}>
                <g className="lid">
                  <path fill="#b87a55" d={eye.lid} />
                  <path d={eye.edge} fill="none" stroke="#1c1915" strokeWidth="8" />
                </g>
              </g>
            </g>
          ))}
        </svg>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/him-body.svg?v=2" alt="" width={2256} height={3008} fetchPriority="high" />
      <svg viewBox={BOX} aria-hidden="true">
        <g className="cord" style={{ transformOrigin: "922px 1830px" }}>
          <path fill="#5a3a29" d="M908,1996c0-8,1-17,0-25c-1-5-2-10-2-14c-1-16-1-31-2-46c-1-11-4-26-3-37c2-11,28-53,38-59c3,8,1,20,1,29c4,38,8,76,10,115c1,10,1,20,1,30c1,16,2,32,2,49c0,9,2,16,1,25c-1,7-3,16-7,21c-2,4-7,4-8,9c-1,4,4,5,4,10c0,6-2,12-2,18c-1,16,2,53-4,66c-4,0-7,0-11,0c-4-9-2-74-1-88c1,0,7-2,8-3c1-3,1-8,1-11c3-15,9-26,5-41c-1,0-2,0-3,0c-1,14-3,29-5,43c-3,1-7,1-10-2c-10-12-8-60-11-78c-1-6-6-6-7-12c2,0,3-1,5,1Zm25,187c0,0,0,0,0,0c1-1,1-1,1-2c1-15,2-32,1-47c0-2,2-4,2-7c1-8,1-16,1-24c-4-3-6-3-10,0c2,26,1,52,1,78c1,1,3,1,4,2ZM892,1865c-3-16,2-19,15-26c0,1,1,1,1,2c-3,6-10,22-16,24Z" />
          <path fill="#8a5a40" d="M936,2088c2-11,6-23,6-34c0-5-2-9-3-14c-1,0-1,0-2,0c-5,8,0,24-9,28c1,6,2,11,2,17c-3,1-7,2-9-2c-8-15-7-47-8-64c-1-13-4-25-5-37c-1-14,0-28-1-41c-1-17-4-34-4-51c0-5-1-9-1-13c1-9,30-60,36-60c2,11,2,25,2,37c1,13,2,26,3,40c0,5,2,10,3,15c1,13,2,26,3,38c1,22,1,44,2,66c1,18,7,41,3,58c-3,10-8,16-18,17ZM907,1840c-2,6-10,22-15,25c-2-11,1-25,15-25ZM941,2099c-2,15-1,30-1,46c0,9-1,19-1,28c0,3,0,10-2,12c-1,1-4,2-6,2c-11,0-5-38-5-46c0-9-4-33-1-40c1-3,14-3,16-2Zm-8,84c0,0,0,0,0,0c1-1,1-1,1-2c1-15,2-32,1-47c0-2,2-4,2-7c1-8,1-16,1-24c-4-3-6-3-10,0c2,26,1,52,1,78c1,1,3,1,4,2Z" />
          <path fill="#b87a55" d="M933,2101c4-2,4-2,8,0c-2,12,1,83-6,85c-10,3-10-5-10-12c0-13,1-26,1-39c0-11-3-23,0-35c2,0,3,0,5,0c0,1-1,2-1,3c-1,0-1,0-2,0c3,26,2,52,2,78c1,0,2,1,3,1c0-27,3-52,4-79c-1-1-3-1-4-2Z" />
          <path fill="#dba67a" d="M937,2105c4,5,2,73-1,79c-2,5-8,1-8-4c-1-23-1-46,0-69c0,0,1,0,1,0c2,23,1,47,1,70c1,0,2,1,3,1c0-14,1-28,2-42c0-2-1-5-1-7c0-1,2-2,2-3c2-5,1-19,1-25Z" />
          <path fill="#ee7d2b" d="M934,2182c-1,0-3,0-4,0c-3-10-1-63-2-79c4-3,6-1,10,0c0,10,0,20-3,30c0,0-1,45-1,49Z" />
        </g>
        <g className="cord" style={{ transformOrigin: "852px 1950px" }}>
          <path fill="#5a3a29" d="M854,1931c-4,15-16,29-24,42c-8,15-15,31-24,46c0,0-1,0-1,0c0-8-1-17,2-25c3-10,36-63,47-63ZM862,1938c0,22-2,49-8,71c-3,8-8,15-10,23c-3,12-3,26-5,38c-1,8-2,44-6,49c-2,2-6,2-8,2c-4,1-7-2-8-5c-2-7,5-61,7-71c1-5,3-8,3-14c-1-11-8-15-4-29c4-13,7-9,12-17c7-10,3-18,17-23c2-8,4-16,6-24c1,0,3,0,4,0Zm-28,166c0-12-1-24,1-36c0-4,2-6,3-9c1-3,1-10,1-13c0-2,1-6,1-8c0-1-2-3-2-4c-4-5-9,4-10,8c-4,10-2,22-3,32c-1,10-9,34-4,42c2,3,6,2,8,1c1-3,1-13,5-13ZM820,1962c0,1,1,1,1,2c-5,9-10,17-14,26c0,0-1,0-1,0c-3-15,3-19,14-28Z" />
          <path fill="#8a5a40" d="M806,2017c-2-6-2-14,0-20c4-11,37-66,48-66c-5,14-15,27-23,40c-9,15-16,31-25,46ZM833,1997c0,0,0,0,3-1c-1-12,3-31,17-32c2-8,3-18,6-25c1,0,2,0,3,0c-2,22-3,45-8,67c-3,10-9,18-10,29c-2,12-8,76-10,81c-2,4-11,8-14,4c-2-3-2-7-2-10c0-14,3-28,5-42c0-4,6-39,6-39c0-2-3-4-4-6c-3-7-3-33,8-33c0,2,0,5,0,7Zm1,107c0-12-1-24,1-36c0-4,2-6,3-9c1-3,1-10,1-13c0-2,1-6,1-8c0-1-2-3-2-4c-4-5-9,4-10,8c-4,10-2,22-3,32c-1,10-9,34-4,42c2,3,6,2,8,1c1-3,1-13,5-13ZM818,1964c2,4-8,19-11,23c0,0-1,0-1,0c-3-12,4-16,12-23Z" />
          <path fill="#b87a55" d="M861,1941c0,8,1,18-3,25c-1,0-2,0-3,0c-2-8,2-17,4-25c1,0,1,0,2,0ZM840,2030c1-11,6-20,9-30c2-8,2-15,5-22c1,0,1,0,2,0c0,9-4,52-16,52ZM834,2100c-2-11-2-21,0-32c0-4,2-6,3-9c2-4,2-17,2-21c0-1-2-5-3-6c3-1,3-1,6-1c1,6-6,67-8,69ZM820,2099c1-10,2-35,6-44c0,0,1,0,1,0c0,8-2,39-7,44ZM829,2117c0-5,0-9,2-14c1,0,2,1,3,1c-1,14,0,16-14,16c-2-6-2-15,0-20c0,0,1,0,1,0c0,5,0,11,0,16c3,0,5,1,8,1Z" />
          <path fill="#dba67a" d="M843,2022c2-8,5-15,7-22c0-3,0-8,1-10c0-1,2-1,3-1c3,11-3,23-7,33c-1,0-3,0-4,0ZM833,2094c-1-9-1-19,1-28c1-3,3-6,3-9c1-5,1-10,1-15c0-1,0-2,2-2c3,16-3,37-5,53c0,0,0,0-2,1Z" />
          <path fill="#ee7d2b" d="M829,2117c-4,1-5,1-8-1c0-8-1-18,0-26c1-5,4-9,4-15c1-12-2-31,7-41c5-4,7,3,8,6c-2,2-1,9-1,13c-1,5-4,9-4,14c-1,6-2,14-2,21c0,4,2,9,1,13c0,3-2,4-3,6c-1,3-2,7-2,10Z" />
        </g>
      </svg>
      <span className="him-shade" />
    </div>
  );
}
