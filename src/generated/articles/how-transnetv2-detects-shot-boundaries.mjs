// Generated from src/content/blog/how-transnetv2-detects-shot-boundaries.mdx; do not edit.
import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    annotation: "annotation",
    code: "code",
    figcaption: "figcaption",
    figure: "figure",
    h2: "h2",
    h3: "h3",
    li: "li",
    math: "math",
    mfrac: "mfrac",
    mi: "mi",
    mn: "mn",
    mo: "mo",
    mrow: "mrow",
    msub: "msub",
    msubsup: "msubsup",
    mtext: "mtext",
    ol: "ol",
    p: "p",
    pre: "pre",
    semantics: "semantics",
    span: "span",
    strong: "strong",
    ul: "ul",
    ...props.components
  }, {Callout, EquationNote, Figure, References} = _components;
  if (!Callout) _missingMdxReference("Callout", true);
  if (!EquationNote) _missingMdxReference("EquationNote", true);
  if (!Figure) _missingMdxReference("Figure", true);
  if (!References) _missingMdxReference("References", true);
  return _jsxs(_Fragment, {
    children: [_jsx(_components.p, {
      children: "Shot boundary detection is the indexing layer beneath many video systems. Before\nselecting keyframes, deduplicating views, or embedding a long recording, we need to\nknow where one continuous camera take ends and another begins."
    }), "\n", _jsx(_components.p, {
      children: "A threshold on adjacent-frame pixel difference handles easy hard cuts. It also\nfires on flashes, rapid ego motion, exposure changes, and occlusion. Gradual\ntransitions create the opposite problem: no single pair of frames is different\nenough, although the visual source changes across a short interval. TransNetV2\nlearns temporal evidence for both cases."
    }), "\n", _jsx(_components.h2, {
      id: "define-the-boundary-before-detecting-it",
      children: "Define the boundary before detecting it"
    }), "\n", _jsxs(_components.p, {
      children: ["Suppose a video contains frames ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "f"
                  }), _jsx(_components.mn, {
                    children: "0"
                  })]
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mo, {
                  children: "…"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "f"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "T"
                    }), _jsx(_components.mo, {
                      children: "−"
                    }), _jsx(_components.mn, {
                      children: "1"
                    })]
                  })]
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "f_0,\\ldots,f_{T-1}"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.9028em",
                verticalAlign: "-0.2083em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.1076em"
                },
                children: "f"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.3011em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "-0.1076em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mtight",
                            children: "0"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "minner",
              children: "…"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.1076em"
                },
                children: "f"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.3283em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "-0.1076em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsxs(_components.span, {
                            className: "mord mtight",
                            children: [_jsx(_components.span, {
                              className: "mord mathnormal mtight",
                              style: {
                                marginRight: "0.1389em"
                              },
                              children: "T"
                            }), _jsx(_components.span, {
                              className: "mbin mtight",
                              children: "−"
                            }), _jsx(_components.span, {
                              className: "mord mtight",
                              children: "1"
                            })]
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2083em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            })]
          })
        })]
      }), ". A detector outputs a\nprobability ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "p"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "p_t"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.625em",
                verticalAlign: "-0.1944em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "p"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2806em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "0em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "t"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            })]
          })
        })]
      }), " associated with frame index ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "t"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "t"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.6151em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "t"
            })]
          })
        })]
      }), ". That value is not useful until\nits convention is explicit:"]
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: ["does ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "t"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "t"
                })]
              })
            })
          }), _jsx(_components.span, {
            className: "katex-html",
            "aria-hidden": "true",
            children: _jsxs(_components.span, {
              className: "base",
              children: [_jsx(_components.span, {
                className: "strut",
                style: {
                  height: "0.6151em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "t"
              })]
            })
          })]
        }), " denote the last frame of the old shot or the first frame of the new one?"]
      }), "\n", _jsx(_components.li, {
        children: "does a gradual transition produce one centre frame or an interval?"
      }), "\n", _jsxs(_components.li, {
        children: ["does the timestamp refer to presentation time from the container or to\n", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsx(_components.mi, {
                    children: "t"
                  }), _jsx(_components.mi, {
                    mathvariant: "normal",
                    children: "/"
                  }), _jsx(_components.mtext, {
                    children: "fps"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "t/\\text{fps}"
                })]
              })
            })
          }), _jsx(_components.span, {
            className: "katex-html",
            "aria-hidden": "true",
            children: _jsxs(_components.span, {
              className: "base",
              children: [_jsx(_components.span, {
                className: "strut",
                style: {
                  height: "1em",
                  verticalAlign: "-0.25em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "t"
              }), _jsx(_components.span, {
                className: "mord",
                children: "/"
              }), _jsx(_components.span, {
                className: "mord text",
                children: _jsx(_components.span, {
                  className: "mord",
                  children: "fps"
                })
              })]
            })
          })]
        }), "?"]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "For variable-frame-rate material, use decoded presentation timestamps. Assuming a\nconstant frame rate creates drift precisely where a downstream user expects a\nboundary to be exact."
    }), "\n", _jsx(Callout, {
      tone: "note",
      title: "Pipeline invariant",
      children: _jsxs(_components.p, {
        children: ["Store shots as half-open frame intervals ", _jsx(_components.code, {
          children: "[start, end)"
        }), ". Adjacent shots then meet\nwithout sharing or dropping a frame, and a shot’s length is simply ", _jsx(_components.code, {
          children: "end - start"
        }), "."]
      })
    }), "\n", _jsx(_components.h2, {
      id: "why-pairwise-difference-is-insufficient",
      children: "Why pairwise difference is insufficient"
    }), "\n", _jsx(_components.p, {
      children: "A basic detector might compute"
    }), "\n", _jsx(_components.span, {
      className: "katex-display",
      children: _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            display: "block",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "d"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.mfrac, {
                  children: [_jsx(_components.mn, {
                    children: "1"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "H"
                    }), _jsx(_components.mi, {
                      children: "W"
                    }), _jsx(_components.mi, {
                      children: "C"
                    })]
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "∥"
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "f"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  children: "−"
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "f"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "t"
                    }), _jsx(_components.mo, {
                      children: "−"
                    }), _jsx(_components.mn, {
                      children: "1"
                    })]
                  })]
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mo, {
                    stretchy: "false",
                    children: "∥"
                  }), _jsx(_components.mn, {
                    children: "1"
                  })]
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "d_t = \\frac{1}{HWC}\\lVert f_t-f_{t-1}\\rVert_1"
              })]
            })
          })
        }), _jsxs(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: [_jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.8444em",
                verticalAlign: "-0.15em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "d"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2806em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "0em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "t"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            }), _jsx(_components.span, {
              className: "mrel",
              children: "="
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "2.0074em",
                verticalAlign: "-0.686em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mopen nulldelimiter"
              }), _jsx(_components.span, {
                className: "mfrac",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "1.3214em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-2.314em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.0813em"
                            },
                            children: "H"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "W"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.0715em"
                            },
                            children: "C"
                          })]
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.23em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "frac-line",
                          style: {
                            borderBottomWidth: "0.04em"
                          }
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.677em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "mord",
                          children: _jsx(_components.span, {
                            className: "mord",
                            children: "1"
                          })
                        })]
                      })]
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.686em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              }), _jsx(_components.span, {
                className: "mclose nulldelimiter"
              })]
            }), _jsx(_components.span, {
              className: "mopen",
              children: "∥"
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.1076em"
                },
                children: "f"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2806em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "-0.1076em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "t"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2222em"
              }
            }), _jsx(_components.span, {
              className: "mbin",
              children: "−"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2222em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.1076em"
                },
                children: "f"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.3011em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "-0.1076em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsxs(_components.span, {
                            className: "mord mtight",
                            children: [_jsx(_components.span, {
                              className: "mord mathnormal mtight",
                              children: "t"
                            }), _jsx(_components.span, {
                              className: "mbin mtight",
                              children: "−"
                            }), _jsx(_components.span, {
                              className: "mord mtight",
                              children: "1"
                            })]
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2083em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsxs(_components.span, {
              className: "mclose",
              children: [_jsx(_components.span, {
                className: "mclose",
                children: "∥"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.3011em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "0em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mtight",
                            children: "1"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["and declare a boundary when ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "d"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "d_t"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.8444em",
                verticalAlign: "-0.15em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "d"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2806em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "0em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "t"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            })]
          })
        })]
      }), " exceeds a threshold. This ignores temporal\ncontext. A bright flash raises one difference and then reverses on the next frame;\na true cut tends to establish a new, persistent visual regime. A dissolve spreads\nmoderate change across several frames."]
    }), "\n", _jsx(_components.p, {
      children: "The model therefore needs a temporal receptive field, local visual descriptors,\nand evidence about whether similarities before and after a candidate frame form\ntwo coherent groups."
    }), "\n", _jsx(_components.h2, {
      id: "the-transnetv2-evidence-path",
      children: "The TransNetV2 evidence path"
    }), "\n", _jsx(_components.p, {
      children: "TransNetV2 is a feed-forward temporal convolutional model. Its main learned stream\nuses stacks of dilated 3D convolutional cells. Spatial dimensions are progressively\npooled while temporal dilation expands the frame context without requiring a\nrecurrent network."
    }), "\n", _jsx(_components.p, {
      children: "At a high level, the network combines three kinds of evidence:"
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "learned spatiotemporal features"
        }), " from the dilated convolution stack;"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "frame-similarity features"
        }), " that expose repeated or abruptly changing learned\nrepresentations across the temporal window;"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "colour-histogram similarities"
        }), " that provide a simple signal when appearance\ndistributions change."]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "The handcrafted branches do not replace learned features. They give the classifier\ndirect access to comparisons that a compact convolutional network would otherwise\nneed to rediscover."
    }), "\n", _jsx(Figure, {
      number: "1",
      caption: "A conceptual inference window. Dilated temporal convolutions aggregate local frame evidence; similarity branches compare positions across the window; the head emits a probability for every central frame.",
      children: _jsxs("div", {
        className: "shot-model-diagram",
        role: "img",
        "aria-label": "Frames flow into temporal convolutions and similarity features, then into a boundary probability sequence",
        children: [_jsxs("div", {
          className: "shot-frame-strip",
          children: [_jsx("i", {
            children: "fₜ₋₃"
          }), _jsx("i", {
            children: "fₜ₋₂"
          }), _jsx("i", {
            children: "fₜ₋₁"
          }), _jsx("i", {
            className: "is-boundary",
            children: "fₜ"
          }), _jsx("i", {
            children: "fₜ₊₁"
          }), _jsx("i", {
            children: "fₜ₊₂"
          })]
        }), _jsx("span", {
          "aria-hidden": "true",
          children: "↓"
        }), _jsxs("div", {
          className: "shot-feature-rows",
          children: [_jsx("span", {
            children: "Dilated 3D convolutions"
          }), _jsx("span", {
            children: "Learned frame similarity"
          }), _jsx("span", {
            children: "RGB histogram similarity"
          })]
        }), _jsx("span", {
          "aria-hidden": "true",
          children: "↓"
        }), _jsxs("div", {
          className: "shot-probability-strip",
          children: [_jsx("i", {
            style: {
              "--p": "8%"
            }
          }), _jsx("i", {
            style: {
              "--p": "12%"
            }
          }), _jsx("i", {
            style: {
              "--p": "36%"
            }
          }), _jsx("i", {
            className: "is-peak",
            style: {
              "--p": "94%"
            }
          }), _jsx("i", {
            style: {
              "--p": "24%"
            }
          }), _jsx("i", {
            style: {
              "--p": "7%"
            }
          })]
        })]
      })
    }), "\n", _jsx(_components.h3, {
      id: "dilated-temporal-convolutions",
      children: "Dilated temporal convolutions"
    }), "\n", _jsxs(_components.p, {
      children: ["A standard temporal convolution with kernel width three sees nearby frames.\nIncreasing dilation to ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mn, {
                  children: "1"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mn, {
                  children: "2"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mn, {
                  children: "4"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mo, {
                  children: "…"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "1,2,4,\\ldots"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.8389em",
                verticalAlign: "-0.1944em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "1"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "2"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "4"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "minner",
              children: "…"
            })]
          })
        })]
      }), " spaces the sampled positions apart, enlarging\nthe receptive field while retaining a small kernel. Stacking multiple dilation\nrates lets the model detect an abrupt discontinuity and reason about the stable\nsegments on either side."]
    }), "\n", _jsx(_components.p, {
      children: "Three-dimensional kernels initially mix space and time, so the representation can\ndistinguish coherent object or camera motion from a whole-frame source change.\nSpatial pooling then makes later computation economical."
    }), "\n", _jsx(_components.h3, {
      id: "similarity-features",
      children: "Similarity features"
    }), "\n", _jsxs(_components.p, {
      children: ["If ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "e"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "e_t"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.5806em",
                verticalAlign: "-0.15em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "e"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2806em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "0em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "t"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            })]
          })
        })]
      }), " is a learned frame embedding, a similarity branch can expose a local\nmatrix such as"]
    }), "\n", _jsx(_components.span, {
      className: "katex-display",
      children: _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            display: "block",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "M"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "i"
                    }), _jsx(_components.mi, {
                      children: "j"
                    })]
                  })]
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.mfrac, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsxs(_components.msubsup, {
                      children: [_jsx(_components.mi, {
                        children: "e"
                      }), _jsx(_components.mi, {
                        children: "i"
                      }), _jsx(_components.mi, {
                        mathvariant: "normal",
                        children: "⊤"
                      })]
                    }), _jsxs(_components.msub, {
                      children: [_jsx(_components.mi, {
                        children: "e"
                      }), _jsx(_components.mi, {
                        children: "j"
                      })]
                    })]
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mo, {
                      stretchy: "false",
                      children: "∥"
                    }), _jsxs(_components.msub, {
                      children: [_jsx(_components.mi, {
                        children: "e"
                      }), _jsx(_components.mi, {
                        children: "i"
                      })]
                    }), _jsxs(_components.msub, {
                      children: [_jsx(_components.mo, {
                        stretchy: "false",
                        children: "∥"
                      }), _jsx(_components.mn, {
                        children: "2"
                      })]
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: "∥"
                    }), _jsxs(_components.msub, {
                      children: [_jsx(_components.mi, {
                        children: "e"
                      }), _jsx(_components.mi, {
                        children: "j"
                      })]
                    }), _jsxs(_components.msub, {
                      children: [_jsx(_components.mo, {
                        stretchy: "false",
                        children: "∥"
                      }), _jsx(_components.mn, {
                        children: "2"
                      })]
                    })]
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "M_{ij}\n=\n\\frac{e_i^\\top e_j}{\\lVert e_i\\rVert_2\\lVert e_j\\rVert_2}."
              })]
            })
          })
        }), _jsxs(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: [_jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.9694em",
                verticalAlign: "-0.2861em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.109em"
                },
                children: "M"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.3117em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "-0.109em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mtight",
                            children: _jsx(_components.span, {
                              className: "mord mathnormal mtight",
                              style: {
                                marginRight: "0.0572em"
                              },
                              children: "ij"
                            })
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2861em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            }), _jsx(_components.span, {
              className: "mrel",
              children: "="
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "2.4982em",
                verticalAlign: "-0.9721em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mopen nulldelimiter"
              }), _jsx(_components.span, {
                className: "mfrac",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "1.5261em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-2.314em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsx(_components.span, {
                            className: "mopen",
                            children: "∥"
                          }), _jsxs(_components.span, {
                            className: "mord",
                            children: [_jsx(_components.span, {
                              className: "mord mathnormal",
                              children: "e"
                            }), _jsx(_components.span, {
                              className: "msupsub",
                              children: _jsxs(_components.span, {
                                className: "vlist-t vlist-t2",
                                children: [_jsxs(_components.span, {
                                  className: "vlist-r",
                                  children: [_jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.3117em"
                                    },
                                    children: _jsxs(_components.span, {
                                      style: {
                                        top: "-2.55em",
                                        marginLeft: "0em",
                                        marginRight: "0.05em"
                                      },
                                      children: [_jsx(_components.span, {
                                        className: "pstrut",
                                        style: {
                                          height: "2.7em"
                                        }
                                      }), _jsx(_components.span, {
                                        className: "sizing reset-size6 size3 mtight",
                                        children: _jsx(_components.span, {
                                          className: "mord mathnormal mtight",
                                          children: "i"
                                        })
                                      })]
                                    })
                                  }), _jsx(_components.span, {
                                    className: "vlist-s",
                                    children: "​"
                                  })]
                                }), _jsx(_components.span, {
                                  className: "vlist-r",
                                  children: _jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.15em"
                                    },
                                    children: _jsx(_components.span, {})
                                  })
                                })]
                              })
                            })]
                          }), _jsxs(_components.span, {
                            className: "mclose",
                            children: [_jsx(_components.span, {
                              className: "mclose",
                              children: "∥"
                            }), _jsx(_components.span, {
                              className: "msupsub",
                              children: _jsxs(_components.span, {
                                className: "vlist-t vlist-t2",
                                children: [_jsxs(_components.span, {
                                  className: "vlist-r",
                                  children: [_jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.3011em"
                                    },
                                    children: _jsxs(_components.span, {
                                      style: {
                                        top: "-2.55em",
                                        marginLeft: "0em",
                                        marginRight: "0.05em"
                                      },
                                      children: [_jsx(_components.span, {
                                        className: "pstrut",
                                        style: {
                                          height: "2.7em"
                                        }
                                      }), _jsx(_components.span, {
                                        className: "sizing reset-size6 size3 mtight",
                                        children: _jsx(_components.span, {
                                          className: "mord mtight",
                                          children: "2"
                                        })
                                      })]
                                    })
                                  }), _jsx(_components.span, {
                                    className: "vlist-s",
                                    children: "​"
                                  })]
                                }), _jsx(_components.span, {
                                  className: "vlist-r",
                                  children: _jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.15em"
                                    },
                                    children: _jsx(_components.span, {})
                                  })
                                })]
                              })
                            })]
                          }), _jsx(_components.span, {
                            className: "mopen",
                            children: "∥"
                          }), _jsxs(_components.span, {
                            className: "mord",
                            children: [_jsx(_components.span, {
                              className: "mord mathnormal",
                              children: "e"
                            }), _jsx(_components.span, {
                              className: "msupsub",
                              children: _jsxs(_components.span, {
                                className: "vlist-t vlist-t2",
                                children: [_jsxs(_components.span, {
                                  className: "vlist-r",
                                  children: [_jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.3117em"
                                    },
                                    children: _jsxs(_components.span, {
                                      style: {
                                        top: "-2.55em",
                                        marginLeft: "0em",
                                        marginRight: "0.05em"
                                      },
                                      children: [_jsx(_components.span, {
                                        className: "pstrut",
                                        style: {
                                          height: "2.7em"
                                        }
                                      }), _jsx(_components.span, {
                                        className: "sizing reset-size6 size3 mtight",
                                        children: _jsx(_components.span, {
                                          className: "mord mathnormal mtight",
                                          style: {
                                            marginRight: "0.0572em"
                                          },
                                          children: "j"
                                        })
                                      })]
                                    })
                                  }), _jsx(_components.span, {
                                    className: "vlist-s",
                                    children: "​"
                                  })]
                                }), _jsx(_components.span, {
                                  className: "vlist-r",
                                  children: _jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.2861em"
                                    },
                                    children: _jsx(_components.span, {})
                                  })
                                })]
                              })
                            })]
                          }), _jsxs(_components.span, {
                            className: "mclose",
                            children: [_jsx(_components.span, {
                              className: "mclose",
                              children: "∥"
                            }), _jsx(_components.span, {
                              className: "msupsub",
                              children: _jsxs(_components.span, {
                                className: "vlist-t vlist-t2",
                                children: [_jsxs(_components.span, {
                                  className: "vlist-r",
                                  children: [_jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.3011em"
                                    },
                                    children: _jsxs(_components.span, {
                                      style: {
                                        top: "-2.55em",
                                        marginLeft: "0em",
                                        marginRight: "0.05em"
                                      },
                                      children: [_jsx(_components.span, {
                                        className: "pstrut",
                                        style: {
                                          height: "2.7em"
                                        }
                                      }), _jsx(_components.span, {
                                        className: "sizing reset-size6 size3 mtight",
                                        children: _jsx(_components.span, {
                                          className: "mord mtight",
                                          children: "2"
                                        })
                                      })]
                                    })
                                  }), _jsx(_components.span, {
                                    className: "vlist-s",
                                    children: "​"
                                  })]
                                }), _jsx(_components.span, {
                                  className: "vlist-r",
                                  children: _jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.15em"
                                    },
                                    children: _jsx(_components.span, {})
                                  })
                                })]
                              })
                            })]
                          })]
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.23em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "frac-line",
                          style: {
                            borderBottomWidth: "0.04em"
                          }
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.677em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsxs(_components.span, {
                            className: "mord",
                            children: [_jsx(_components.span, {
                              className: "mord mathnormal",
                              children: "e"
                            }), _jsx(_components.span, {
                              className: "msupsub",
                              children: _jsxs(_components.span, {
                                className: "vlist-t vlist-t2",
                                children: [_jsxs(_components.span, {
                                  className: "vlist-r",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.8491em"
                                    },
                                    children: [_jsxs(_components.span, {
                                      style: {
                                        top: "-2.4413em",
                                        marginLeft: "0em",
                                        marginRight: "0.05em"
                                      },
                                      children: [_jsx(_components.span, {
                                        className: "pstrut",
                                        style: {
                                          height: "2.7em"
                                        }
                                      }), _jsx(_components.span, {
                                        className: "sizing reset-size6 size3 mtight",
                                        children: _jsx(_components.span, {
                                          className: "mord mathnormal mtight",
                                          children: "i"
                                        })
                                      })]
                                    }), _jsxs(_components.span, {
                                      style: {
                                        top: "-3.063em",
                                        marginRight: "0.05em"
                                      },
                                      children: [_jsx(_components.span, {
                                        className: "pstrut",
                                        style: {
                                          height: "2.7em"
                                        }
                                      }), _jsx(_components.span, {
                                        className: "sizing reset-size6 size3 mtight",
                                        children: _jsx(_components.span, {
                                          className: "mord mtight",
                                          children: "⊤"
                                        })
                                      })]
                                    })]
                                  }), _jsx(_components.span, {
                                    className: "vlist-s",
                                    children: "​"
                                  })]
                                }), _jsx(_components.span, {
                                  className: "vlist-r",
                                  children: _jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.2587em"
                                    },
                                    children: _jsx(_components.span, {})
                                  })
                                })]
                              })
                            })]
                          }), _jsxs(_components.span, {
                            className: "mord",
                            children: [_jsx(_components.span, {
                              className: "mord mathnormal",
                              children: "e"
                            }), _jsx(_components.span, {
                              className: "msupsub",
                              children: _jsxs(_components.span, {
                                className: "vlist-t vlist-t2",
                                children: [_jsxs(_components.span, {
                                  className: "vlist-r",
                                  children: [_jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.3117em"
                                    },
                                    children: _jsxs(_components.span, {
                                      style: {
                                        top: "-2.55em",
                                        marginLeft: "0em",
                                        marginRight: "0.05em"
                                      },
                                      children: [_jsx(_components.span, {
                                        className: "pstrut",
                                        style: {
                                          height: "2.7em"
                                        }
                                      }), _jsx(_components.span, {
                                        className: "sizing reset-size6 size3 mtight",
                                        children: _jsx(_components.span, {
                                          className: "mord mathnormal mtight",
                                          style: {
                                            marginRight: "0.0572em"
                                          },
                                          children: "j"
                                        })
                                      })]
                                    })
                                  }), _jsx(_components.span, {
                                    className: "vlist-s",
                                    children: "​"
                                  })]
                                }), _jsx(_components.span, {
                                  className: "vlist-r",
                                  children: _jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.2861em"
                                    },
                                    children: _jsx(_components.span, {})
                                  })
                                })]
                              })
                            })]
                          })]
                        })]
                      })]
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.9721em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              }), _jsx(_components.span, {
                className: "mclose nulldelimiter"
              })]
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "Near a clean cut, frames on the same side are often mutually similar while\ncross-boundary pairs are less similar. The matrix contains that block structure\nmore directly than a one-dimensional difference score."
    }), "\n", _jsx(_components.p, {
      children: "Colour histograms add a complementary, low-frequency comparison. They are not\nreliable by themselves—two different scenes can share a palette—but can reinforce\nother evidence."
    }), "\n", _jsx(_components.h2, {
      id: "two-training-views-of-a-transition",
      children: "Two training views of a transition"
    }), "\n", _jsx(_components.p, {
      children: "The architecture includes a primary per-frame prediction and an auxiliary\n“many-hot” prediction. The auxiliary target marks a neighbourhood around a\ntransition rather than requiring all evidence to collapse onto one exact frame.\nThis is useful for gradual transitions, where several frames legitimately contain\nmixed visual sources."
    }), "\n", _jsx(_components.p, {
      children: "The primary head still produces localized scores for inference. The auxiliary task\nacts as additional supervision during training; it should not be confused with\nsimply smoothing final probabilities."
    }), "\n", _jsx(_components.h2, {
      id: "windowed-inference-without-seams",
      children: "Windowed inference without seams"
    }), "\n", _jsx(_components.p, {
      children: "Long videos are decoded in overlapping windows. A model needs context on both sides\nof a candidate boundary, so predictions near a window edge are less trustworthy.\nA practical implementation keeps only the central region of each window and uses\nthe overlap as context."
    }), "\n", _jsxs(_components.p, {
      children: ["Let the model consume ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "W"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "W"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.6833em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.1389em"
              },
              children: "W"
            })]
          })
        })]
      }), " frames and let ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "c"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "c"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.4306em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "c"
            })]
          })
        })]
      }), " frames on each side be context. The\nstride is then"]
    }), "\n", _jsx(_components.span, {
      className: "katex-display",
      children: _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            display: "block",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "stride"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mi, {
                  children: "W"
                }), _jsx(_components.mo, {
                  children: "−"
                }), _jsx(_components.mn, {
                  children: "2"
                }), _jsx(_components.mi, {
                  children: "c"
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\operatorname{stride}=W-2c."
              })]
            })
          })
        }), _jsxs(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: [_jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.6944em"
              }
            }), _jsx(_components.span, {
              className: "mop",
              children: _jsx(_components.span, {
                className: "mord mathrm",
                children: "stride"
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            }), _jsx(_components.span, {
              className: "mrel",
              children: "="
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.7667em",
                verticalAlign: "-0.0833em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.1389em"
              },
              children: "W"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2222em"
              }
            }), _jsx(_components.span, {
              className: "mbin",
              children: "−"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2222em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.6444em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "2"
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "c"
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "Pad the first and last windows by repeating edge frames (or follow the reference\nimplementation’s policy), and retain timestamps from the original decoded frames.\nTest stitching with a synthetic boundary placed at every possible window offset;\notherwise periodic misses can hide in aggregate metrics."
    }), "\n", _jsx(_components.h2, {
      id: "from-probabilities-to-transitions",
      children: "From probabilities to transitions"
    }), "\n", _jsx(_components.p, {
      children: "For a hard-cut-only application, thresholding may be enough. For mixed transitions,\ngroup contiguous positive frames into intervals and merge very small gaps."
    }), "\n", _jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [_jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "python",
        "data-theme": "github-dark-dimmed",
        children: "postprocess_boundaries.py"
      }), _jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "python",
        "data-theme": "github-dark-dimmed",
        children: _jsxs(_components.code, {
          "data-line-numbers": "",
          "data-language": "python",
          "data-theme": "github-dark-dimmed",
          style: {
            display: "grid"
          },
          "data-line-numbers-max-digits": "2",
          children: [_jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "from"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " collections.abc "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "import"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " Iterable"
            })]
          }), "\n", _jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\n", _jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "def"
            }), _jsx(_components.span, {
              style: {
                color: "#DCBDFB"
              },
              children: " positive_runs"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "("
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "    probabilities: Iterable["
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: "float"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "],"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "    threshold: "
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: "float"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: " ="
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " 0.5"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ","
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ") -> list[tuple["
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: "int"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ", "
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: "int"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "]]:"
            })]
          }), "\n", _jsx(_components.span, {
            "data-line": "",
            children: _jsx(_components.span, {
              style: {
                color: "#96D0FF"
              },
              children: "    \"\"\"Return inclusive runs whose probabilities cross the threshold.\"\"\""
            })
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "    runs: list[tuple["
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: "int"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ", "
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: "int"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "]] "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "="
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " []"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "    start: "
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: "int"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: " |"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " None"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: " ="
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " None"
            })]
          }), "\n", _jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "    values "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "="
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " list"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "(probabilities)"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "    for"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " index, value "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "in"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " enumerate"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "(values):"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "        if"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " value "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ">="
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " threshold "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "and"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " start "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "is"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " None"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ":"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "            start "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "="
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " index"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "        if"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " value "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "<"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " threshold "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "and"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " start "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "is"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: " not"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " None"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ":"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "            runs.append((start, index "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "-"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " 1"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "))"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "            start "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "="
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " None"
            })]
          }), "\n", _jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "    if"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " start "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "is"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: " not"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " None"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ":"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "        runs.append((start, "
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: "len"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "(values) "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "-"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " 1"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "))"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "    return"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " runs"
            })]
          })]
        })
      })]
    }), "\n", _jsx(_components.p, {
      children: "This function intentionally stops before converting runs into shots. Product\nrequirements decide whether a gradual interval becomes one cut at its centre,\nexcludes the blended frames, or is retained as a transition object with start and\nend timestamps."
    }), "\n", _jsx(EquationNote, {
      children: _jsx(_components.p, {
        children: "Thresholds should be chosen on a validation distribution with the intended metric.\nOptimizing framewise accuracy is usually misleading because non-boundary frames\noutnumber transitions by orders of magnitude."
      })
    }), "\n", _jsx(_components.h2, {
      id: "failure-modes-worth-sampling",
      children: "Failure modes worth sampling"
    }), "\n", _jsx(_components.p, {
      children: "Aggregate F1 does not reveal whether the detector is useful for a POV processing\npipeline. Review at least these slices:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "rapid head or camera rotation;"
      }), "\n", _jsx(_components.li, {
        children: "passing behind a dark object or through a doorway;"
      }), "\n", _jsx(_components.li, {
        children: "flashes, exposure correction, and lights switching;"
      }), "\n", _jsx(_components.li, {
        children: "repeated views of the same scene across a true edit;"
      }), "\n", _jsx(_components.li, {
        children: "dissolves and fades to black;"
      }), "\n", _jsx(_components.li, {
        children: "overlays or inserted graphics;"
      }), "\n", _jsx(_components.li, {
        children: "very short shots;"
      }), "\n", _jsx(_components.li, {
        children: "corrupted or duplicated decoded frames."
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "False positives from fast motion can fragment a shot into tiny pieces, causing\nkeyframe selection to overrepresent that moment. False negatives merge different\nscenes, which can make a single embedding or representative keyframe meaningless.\nMeasure the downstream effect as well as boundary F1."
    }), "\n", _jsx(_components.h2, {
      id: "integrating-with-keyframe-selection",
      children: "Integrating with keyframe selection"
    }), "\n", _jsx(_components.p, {
      children: "A robust shot-aware pipeline follows a simple order:"
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "decode frames and preserve timestamps;"
      }), "\n", _jsx(_components.li, {
        children: "infer boundary probabilities in overlapping windows;"
      }), "\n", _jsx(_components.li, {
        children: "convert transition runs into half-open shot intervals;"
      }), "\n", _jsx(_components.li, {
        children: "reject or specially handle implausibly short intervals;"
      }), "\n", _jsx(_components.li, {
        children: "sample candidate frames away from transition blends;"
      }), "\n", _jsx(_components.li, {
        children: "embed candidates and remove near-duplicates within each shot;"
      }), "\n", _jsx(_components.li, {
        children: "retain boundary confidence and provenance for inspection."
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "The boundary detector provides structure, not semantic importance. A long static\nshot and a short important action may need different keyframe policies. Keeping the\nshot intervals and confidence scores separate from later ranking makes those\npolicies replaceable."
    }), "\n", _jsx(Callout, {
      tone: "insight",
      title: "The architectural lesson",
      children: _jsx(_components.p, {
        children: "TransNetV2 works from evidence at multiple scales: local spatiotemporal change,\npairwise appearance similarity, and temporal context. Its useful abstraction is not\n“large pixel difference,” but “a persistent change of visual source around this\ntime.”"
      })
    }), "\n", _jsx(_components.h2, {
      id: "references",
      children: "References"
    }), "\n", _jsx(References, {
      title: "Selected sources",
      children: _jsxs(_components.ol, {
        children: ["\n", _jsx(_components.li, {
          children: "Souček and Lokoč. “TransNet V2: An Effective Deep Network Architecture for Fast Shot Transition Detection.” arXiv, 2020."
        }), "\n", _jsx(_components.li, {
          children: "Apostolidis and Mezaris. “Fast Shot Segmentation Combining Global and Local Visual Descriptors.” ICASSP, 2014."
        }), "\n"]
      })
    })]
  });
}
export default function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? _jsx(MDXLayout, {
    ...props,
    children: _jsx(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}
function _missingMdxReference(id, component) {
  throw new Error("Expected " + (component ? "component" : "object") + " `" + id + "` to be defined: you likely forgot to import, pass, or provide it.");
}
