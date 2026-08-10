// Generated from src/content/blog/understanding-viterbi-decoding-linear-chain-crfs.mdx; do not edit.
import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    annotation: "annotation",
    code: "code",
    em: "em",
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
    mover: "mover",
    mrow: "mrow",
    mspace: "mspace",
    mstyle: "mstyle",
    msub: "msub",
    msubsup: "msubsup",
    msup: "msup",
    mtable: "mtable",
    mtd: "mtd",
    mtext: "mtext",
    mtr: "mtr",
    munder: "munder",
    munderover: "munderover",
    ol: "ol",
    p: "p",
    pre: "pre",
    semantics: "semantics",
    span: "span",
    strong: "strong",
    table: "table",
    tbody: "tbody",
    td: "td",
    th: "th",
    thead: "thead",
    tr: "tr",
    ul: "ul",
    ...props.components
  }, {Algorithm, Callout, CodeGroup, Definition, EquationNote, Figure, Metric, Proof, References, Theorem} = _components;
  if (!Algorithm) _missingMdxReference("Algorithm", true);
  if (!Callout) _missingMdxReference("Callout", true);
  if (!CodeGroup) _missingMdxReference("CodeGroup", true);
  if (!Definition) _missingMdxReference("Definition", true);
  if (!EquationNote) _missingMdxReference("EquationNote", true);
  if (!Figure) _missingMdxReference("Figure", true);
  if (!Metric) _missingMdxReference("Metric", true);
  if (!Proof) _missingMdxReference("Proof", true);
  if (!References) _missingMdxReference("References", true);
  if (!Theorem) _missingMdxReference("Theorem", true);
  return _jsxs(_Fragment, {
    children: [_jsxs(_components.p, {
      children: ["Sequence labelling looks local only until two plausible labels compete. A token-level\nclassifier can assign one score to every label at every position, but it cannot say\nthat ", _jsx(_components.code, {
        children: "I-PER"
      }), " should usually follow ", _jsx(_components.code, {
        children: "B-PER"
      }), ", or that a medical problem span is unlikely\nto jump directly into a medication span. A linear-chain conditional random field\n(CRF) adds those dependencies while keeping exact decoding possible."]
    }), "\n", _jsxs(_components.p, {
      children: ["This article develops Viterbi decoding from the CRF sequence score rather than\npresenting the recurrence as a formula to memorize. The essential move is to retain\nthe best prefix ", _jsx(_components.strong, {
        children: "for each possible final label"
      }), ". Prefixes ending in the same label\nhave identical options in the future, so all but the best one can be discarded."]
    }), "\n", _jsx(Callout, {
      tone: "insight",
      title: "The one-sentence idea",
      children: _jsxs(_components.p, {
        children: ["Viterbi is dynamic programming over a layered label graph: at layer ", _jsxs(_components.span, {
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
        }), ", store the\nscore and predecessor of the best path that ends at each label."]
      })
    }), "\n", _jsx(_components.h2, {
      id: "motivation",
      children: "Motivation"
    }), "\n", _jsxs(_components.p, {
      children: ["Let an input sequence be\n", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "x"
                  }), _jsx(_components.mn, {
                    children: "1"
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
                    children: "x"
                  }), _jsx(_components.mi, {
                    children: "T"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\mathbf{x}=(x_1,\\ldots,x_T)"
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
                height: "0.4444em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "x"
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
                children: "x"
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
                              marginRight: "0.1389em"
                            },
                            children: "T"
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
              className: "mclose",
              children: ")"
            })]
          })]
        })]
      }), ", and let its label sequence be\n", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "y"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "y"
                  }), _jsx(_components.mn, {
                    children: "1"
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
                    children: "y"
                  }), _jsx(_components.mi, {
                    children: "T"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\mathbf{y}=(y_1,\\ldots,y_T)"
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
                height: "0.6389em",
                verticalAlign: "-0.1944em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              style: {
                marginRight: "0.016em"
              },
              children: "y"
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0359em"
                },
                children: "y"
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
                          marginLeft: "-0.0359em",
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
                  marginRight: "0.0359em"
                },
                children: "y"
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
                          marginLeft: "-0.0359em",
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
                              marginRight: "0.1389em"
                            },
                            children: "T"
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
              className: "mclose",
              children: ")"
            })]
          })]
        })]
      }), ", where every ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "y"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "y_t"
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
                style: {
                  marginRight: "0.0359em"
                },
                children: "y"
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
                          marginLeft: "-0.0359em",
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
      }), " belongs to a set of ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "K"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "K"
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
                marginRight: "0.0715em"
              },
              children: "K"
            })]
          })
        })]
      }), "\nlabels. In named entity recognition, the input could be clinical tokens and the\nlabels could be BIO tags such as ", _jsx(_components.code, {
        children: "B-PROBLEM"
      }), ", ", _jsx(_components.code, {
        children: "I-PROBLEM"
      }), ", and ", _jsx(_components.code, {
        children: "O"
      }), "."]
    }), "\n", _jsxs(_components.p, {
      children: ["A neural encoder produces an ", _jsx(_components.strong, {
        children: "emission score"
      }), " ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "s"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "s_t(j,\\mathbf{x})"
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
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "s"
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            })]
          })
        })]
      }), ": how compatible\nposition ", _jsxs(_components.span, {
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
      }), " is with label ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "j"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "j"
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
                height: "0.854em",
                verticalAlign: "-0.1944em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            })]
          })
        })]
      }), ". These scores are not probabilities and need not\nsum to one. The CRF also learns a transition score ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "A"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "i"
                    }), _jsx(_components.mi, {
                      children: "j"
                    })]
                  })]
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "A_{ij}"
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
                height: "0.9694em",
                verticalAlign: "-0.2861em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "A"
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
            })]
          })
        })]
      }), " for moving from label\n", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "i"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "i"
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
                height: "0.6595em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "i"
            })]
          })
        })]
      }), " at position ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  children: "t"
                }), _jsx(_components.mo, {
                  children: "−"
                }), _jsx(_components.mn, {
                  children: "1"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "t-1"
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
                height: "0.6984em",
                verticalAlign: "-0.0833em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "t"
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
              children: "1"
            })]
          })]
        })]
      }), " to label ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "j"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "j"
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
                height: "0.854em",
                verticalAlign: "-0.1944em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            })]
          })
        })]
      }), " at position ", _jsxs(_components.span, {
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
      }), "."]
    }), "\n", _jsx(_components.p, {
      children: "Independent decoding would choose the highest emission at every position:"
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
                  children: [_jsxs(_components.mover, {
                    accent: "true",
                    children: [_jsx(_components.mi, {
                      children: "y"
                    }), _jsx(_components.mo, {
                      children: "^"
                    })]
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mi, {
                  children: "arg"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsxs(_components.munder, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "max"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    })]
                  }), _jsx(_components.mi, {
                    children: "j"
                  })]
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "s"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\hat y_t = \\arg\\max_j s_t(j,\\mathbf{x})."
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
                height: "0.8889em",
                verticalAlign: "-0.1944em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord accent",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.6944em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "mord mathnormal",
                          style: {
                            marginRight: "0.0359em"
                          },
                          children: "y"
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "accent-body",
                          style: {
                            left: "-0.1944em"
                          },
                          children: _jsx(_components.span, {
                            className: "mord",
                            children: "^"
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
                        height: "0.1944em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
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
                          marginLeft: "-0.0359em",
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
                height: "1.6138em",
                verticalAlign: "-0.8638em"
              }
            }), _jsxs(_components.span, {
              className: "mop",
              children: ["ar", _jsx(_components.span, {
                style: {
                  marginRight: "0.0139em"
                },
                children: "g"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "0.4306em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-2.3723em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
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
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop",
                          children: "max"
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
                      height: "0.8638em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "s"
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["That decision ignores the transition matrix. Viterbi instead finds one sequence\nwhose ", _jsx(_components.strong, {
        children: "total"
      }), " score is maximal:"]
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
                children: [_jsxs(_components.mover, {
                  accent: "true",
                  children: [_jsx(_components.mi, {
                    mathvariant: "bold",
                    children: "y"
                  }), _jsx(_components.mo, {
                    children: "^"
                  })]
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mi, {
                  children: "arg"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsxs(_components.munder, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "max"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    })]
                  }), _jsx(_components.mi, {
                    mathvariant: "bold",
                    children: "y"
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "Score"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "y"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\hat{\\mathbf{y}}\n=\n\\arg\\max_{\\mathbf{y}}\n\\operatorname{Score}(\\mathbf{x},\\mathbf{y})."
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
                height: "0.9023em",
                verticalAlign: "-0.1944em"
              }
            }), _jsx(_components.span, {
              className: "mord accent",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "0.7079em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-3em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        className: "mord mathbf",
                        style: {
                          marginRight: "0.016em"
                        },
                        children: "y"
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3.0134em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        className: "accent-body",
                        style: {
                          left: "-0.25em"
                        },
                        children: _jsx(_components.span, {
                          className: "mord",
                          children: "^"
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
                      height: "0.1944em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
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
                height: "1.5861em",
                verticalAlign: "-0.8361em"
              }
            }), _jsxs(_components.span, {
              className: "mop",
              children: ["ar", _jsx(_components.span, {
                style: {
                  marginRight: "0.0139em"
                },
                children: "g"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "0.4306em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-2.4em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsx(_components.span, {
                          className: "mord mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathbf mtight",
                            style: {
                              marginRight: "0.016em"
                            },
                            children: "y"
                          })
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop",
                          children: "max"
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
                      height: "0.8361em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mop",
              children: _jsx(_components.span, {
                className: "mord mathrm",
                children: "Score"
              })
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              style: {
                marginRight: "0.016em"
              },
              children: "y"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "The distinction matters whenever a slightly weaker local label enables a much more\ncoherent sequence."
    }), "\n", _jsx(_components.h2, {
      id: "sequence-scoring",
      children: "Sequence scoring"
    }), "\n", _jsx(_components.p, {
      children: "For now, omit explicit start and stop states. The score of a complete label sequence\nis"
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
                  children: "Score"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "y"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.munderover, {
                  children: [_jsx(_components.mo, {
                    children: "∑"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "t"
                    }), _jsx(_components.mo, {
                      children: "="
                    }), _jsx(_components.mn, {
                      children: "1"
                    })]
                  }), _jsx(_components.mi, {
                    children: "T"
                  })]
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "s"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "y"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "+"
                }), _jsxs(_components.munderover, {
                  children: [_jsx(_components.mo, {
                    children: "∑"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "t"
                    }), _jsx(_components.mo, {
                      children: "="
                    }), _jsx(_components.mn, {
                      children: "2"
                    })]
                  }), _jsx(_components.mi, {
                    children: "T"
                  })]
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "A"
                  }), _jsxs(_components.mrow, {
                    children: [_jsxs(_components.msub, {
                      children: [_jsx(_components.mi, {
                        children: "y"
                      }), _jsxs(_components.mrow, {
                        children: [_jsx(_components.mi, {
                          children: "t"
                        }), _jsx(_components.mo, {
                          children: "−"
                        }), _jsx(_components.mn, {
                          children: "1"
                        })]
                      })]
                    }), _jsx(_components.mo, {
                      separator: "true",
                      children: ","
                    }), _jsxs(_components.msub, {
                      children: [_jsx(_components.mi, {
                        children: "y"
                      }), _jsx(_components.mi, {
                        children: "t"
                      })]
                    })]
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\operatorname{Score}(\\mathbf{x},\\mathbf{y})\n=\n\\sum_{t=1}^{T} s_t(y_t,\\mathbf{x})\n+\n\\sum_{t=2}^{T} A_{y_{t-1},y_t}."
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mop",
              children: _jsx(_components.span, {
                className: "mord mathrm",
                children: "Score"
              })
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              style: {
                marginRight: "0.016em"
              },
              children: "y"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "3.0954em",
                verticalAlign: "-1.2671em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "1.8283em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-1.8829em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsxs(_components.span, {
                          className: "mord mtight",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "t"
                          }), _jsx(_components.span, {
                            className: "mrel mtight",
                            children: "="
                          }), _jsx(_components.span, {
                            className: "mord mtight",
                            children: "1"
                          })]
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3.05em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop op-symbol large-op",
                          children: "∑"
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-4.3em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsx(_components.span, {
                          className: "mord mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "T"
                          })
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
                      height: "1.2671em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "s"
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
              className: "mopen",
              children: "("
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0359em"
                },
                children: "y"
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
                          marginLeft: "-0.0359em",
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
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2222em"
              }
            }), _jsx(_components.span, {
              className: "mbin",
              children: "+"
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
                height: "3.0954em",
                verticalAlign: "-1.2671em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "1.8283em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-1.8829em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsxs(_components.span, {
                          className: "mord mtight",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "t"
                          }), _jsx(_components.span, {
                            className: "mrel mtight",
                            children: "="
                          }), _jsx(_components.span, {
                            className: "mord mtight",
                            children: "2"
                          })]
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3.05em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop op-symbol large-op",
                          children: "∑"
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-4.3em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsx(_components.span, {
                          className: "mord mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "T"
                          })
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
                      height: "1.2671em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "A"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.1514em"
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
                          children: _jsxs(_components.span, {
                            className: "mord mtight",
                            children: [_jsxs(_components.span, {
                              className: "mord mtight",
                              children: [_jsx(_components.span, {
                                className: "mord mathnormal mtight",
                                style: {
                                  marginRight: "0.0359em"
                                },
                                children: "y"
                              }), _jsx(_components.span, {
                                className: "msupsub",
                                children: _jsxs(_components.span, {
                                  className: "vlist-t vlist-t2",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist-r",
                                    children: [_jsx(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "0.3173em"
                                      },
                                      children: _jsxs(_components.span, {
                                        style: {
                                          top: "-2.357em",
                                          marginLeft: "-0.0359em",
                                          marginRight: "0.0714em"
                                        },
                                        children: [_jsx(_components.span, {
                                          className: "pstrut",
                                          style: {
                                            height: "2.5em"
                                          }
                                        }), _jsx(_components.span, {
                                          className: "sizing reset-size3 size1 mtight",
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
                                        height: "0.2025em"
                                      },
                                      children: _jsx(_components.span, {})
                                    })
                                  })]
                                })
                              })]
                            }), _jsx(_components.span, {
                              className: "mpunct mtight",
                              children: ","
                            }), _jsxs(_components.span, {
                              className: "mord mtight",
                              children: [_jsx(_components.span, {
                                className: "mord mathnormal mtight",
                                style: {
                                  marginRight: "0.0359em"
                                },
                                children: "y"
                              }), _jsx(_components.span, {
                                className: "msupsub",
                                children: _jsxs(_components.span, {
                                  className: "vlist-t vlist-t2",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist-r",
                                    children: [_jsx(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "0.2963em"
                                      },
                                      children: _jsxs(_components.span, {
                                        style: {
                                          top: "-2.357em",
                                          marginLeft: "-0.0359em",
                                          marginRight: "0.0714em"
                                        },
                                        children: [_jsx(_components.span, {
                                          className: "pstrut",
                                          style: {
                                            height: "2.5em"
                                          }
                                        }), _jsx(_components.span, {
                                          className: "sizing reset-size3 size1 mtight",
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
                                        height: "0.143em"
                                      },
                                      children: _jsx(_components.span, {})
                                    })
                                  })]
                                })
                              })]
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
                        height: "0.2918em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["The first sum collects one emission at every position. The second collects one\ntransition for every adjacent pair. Our matrix convention is important:\n", _jsxs(_components.strong, {
        children: ["row ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "i"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "i"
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
                  height: "0.6595em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              })]
            })
          })]
        }), " is the previous label and column ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "j"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "j"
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
                  height: "0.854em",
                  verticalAlign: "-0.1944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              })]
            })
          })]
        }), " is the current label"]
      }), "."]
    }), "\n", _jsxs(_components.p, {
      children: ["Many implementations add vectors ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsxs(_components.msup, {
                  children: [_jsx(_components.mi, {
                    children: "a"
                  }), _jsx(_components.mtext, {
                    children: "start"
                  })]
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "a^{\\text{start}}"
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
                height: "0.7936em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "a"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsx(_components.span, {
                  className: "vlist-t",
                  children: _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.7936em"
                      },
                      children: _jsxs(_components.span, {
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
                            children: _jsx(_components.span, {
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "start"
                              })
                            })
                          })
                        })]
                      })
                    })
                  })
                })
              })]
            })]
          })
        })]
      }), " and ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsxs(_components.msup, {
                  children: [_jsx(_components.mi, {
                    children: "a"
                  }), _jsx(_components.mtext, {
                    children: "stop"
                  })]
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "a^{\\text{stop}}"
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
                height: "0.7936em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "a"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsx(_components.span, {
                  className: "vlist-t",
                  children: _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.7936em"
                      },
                      children: _jsxs(_components.span, {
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
                            children: _jsx(_components.span, {
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "stop"
                              })
                            })
                          })
                        })]
                      })
                    })
                  })
                })
              })]
            })]
          })
        })]
      }), ":"]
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
                  children: "Score"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "y"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msubsup, {
                  children: [_jsx(_components.mi, {
                    children: "a"
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "y"
                    }), _jsx(_components.mn, {
                      children: "1"
                    })]
                  }), _jsx(_components.mtext, {
                    children: "start"
                  })]
                }), _jsx(_components.mo, {
                  children: "+"
                }), _jsxs(_components.munderover, {
                  children: [_jsx(_components.mo, {
                    children: "∑"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "t"
                    }), _jsx(_components.mo, {
                      children: "="
                    }), _jsx(_components.mn, {
                      children: "1"
                    })]
                  }), _jsx(_components.mi, {
                    children: "T"
                  })]
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "s"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "y"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "+"
                }), _jsxs(_components.munderover, {
                  children: [_jsx(_components.mo, {
                    children: "∑"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "t"
                    }), _jsx(_components.mo, {
                      children: "="
                    }), _jsx(_components.mn, {
                      children: "2"
                    })]
                  }), _jsx(_components.mi, {
                    children: "T"
                  })]
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "A"
                  }), _jsxs(_components.mrow, {
                    children: [_jsxs(_components.msub, {
                      children: [_jsx(_components.mi, {
                        children: "y"
                      }), _jsxs(_components.mrow, {
                        children: [_jsx(_components.mi, {
                          children: "t"
                        }), _jsx(_components.mo, {
                          children: "−"
                        }), _jsx(_components.mn, {
                          children: "1"
                        })]
                      })]
                    }), _jsx(_components.mo, {
                      separator: "true",
                      children: ","
                    }), _jsxs(_components.msub, {
                      children: [_jsx(_components.mi, {
                        children: "y"
                      }), _jsx(_components.mi, {
                        children: "t"
                      })]
                    })]
                  })]
                }), _jsx(_components.mo, {
                  children: "+"
                }), _jsxs(_components.msubsup, {
                  children: [_jsx(_components.mi, {
                    children: "a"
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "y"
                    }), _jsx(_components.mi, {
                      children: "T"
                    })]
                  }), _jsx(_components.mtext, {
                    children: "stop"
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\operatorname{Score}(\\mathbf{x},\\mathbf{y})\n=\na^{\\text{start}}_{y_1}\n+\n\\sum_{t=1}^{T} s_t(y_t,\\mathbf{x})\n+\n\\sum_{t=2}^{T} A_{y_{t-1},y_t}\n+\na^{\\text{stop}}_{y_T}."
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mop",
              children: _jsx(_components.span, {
                className: "mord mathrm",
                children: "Score"
              })
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              style: {
                marginRight: "0.016em"
              },
              children: "y"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "1.2267em",
                verticalAlign: "-0.3831em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "a"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.8436em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-2.453em",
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
                            children: _jsxs(_components.span, {
                              className: "mord mtight",
                              children: [_jsx(_components.span, {
                                className: "mord mathnormal mtight",
                                style: {
                                  marginRight: "0.0359em"
                                },
                                children: "y"
                              }), _jsx(_components.span, {
                                className: "msupsub",
                                children: _jsxs(_components.span, {
                                  className: "vlist-t vlist-t2",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist-r",
                                    children: [_jsx(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "0.3173em"
                                      },
                                      children: _jsxs(_components.span, {
                                        style: {
                                          top: "-2.357em",
                                          marginLeft: "-0.0359em",
                                          marginRight: "0.0714em"
                                        },
                                        children: [_jsx(_components.span, {
                                          className: "pstrut",
                                          style: {
                                            height: "2.5em"
                                          }
                                        }), _jsx(_components.span, {
                                          className: "sizing reset-size3 size1 mtight",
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
                                        height: "0.143em"
                                      },
                                      children: _jsx(_components.span, {})
                                    })
                                  })]
                                })
                              })]
                            })
                          })
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.113em",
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
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "start"
                              })
                            })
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
                        height: "0.3831em"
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
              children: "+"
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
                height: "3.0954em",
                verticalAlign: "-1.2671em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "1.8283em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-1.8829em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsxs(_components.span, {
                          className: "mord mtight",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "t"
                          }), _jsx(_components.span, {
                            className: "mrel mtight",
                            children: "="
                          }), _jsx(_components.span, {
                            className: "mord mtight",
                            children: "1"
                          })]
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3.05em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop op-symbol large-op",
                          children: "∑"
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-4.3em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsx(_components.span, {
                          className: "mord mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "T"
                          })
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
                      height: "1.2671em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "s"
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
              className: "mopen",
              children: "("
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0359em"
                },
                children: "y"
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
                          marginLeft: "-0.0359em",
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
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2222em"
              }
            }), _jsx(_components.span, {
              className: "mbin",
              children: "+"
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
                height: "3.0954em",
                verticalAlign: "-1.2671em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "1.8283em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-1.8829em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsxs(_components.span, {
                          className: "mord mtight",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "t"
                          }), _jsx(_components.span, {
                            className: "mrel mtight",
                            children: "="
                          }), _jsx(_components.span, {
                            className: "mord mtight",
                            children: "2"
                          })]
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3.05em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop op-symbol large-op",
                          children: "∑"
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-4.3em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsx(_components.span, {
                          className: "mord mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "T"
                          })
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
                      height: "1.2671em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "A"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.1514em"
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
                          children: _jsxs(_components.span, {
                            className: "mord mtight",
                            children: [_jsxs(_components.span, {
                              className: "mord mtight",
                              children: [_jsx(_components.span, {
                                className: "mord mathnormal mtight",
                                style: {
                                  marginRight: "0.0359em"
                                },
                                children: "y"
                              }), _jsx(_components.span, {
                                className: "msupsub",
                                children: _jsxs(_components.span, {
                                  className: "vlist-t vlist-t2",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist-r",
                                    children: [_jsx(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "0.3173em"
                                      },
                                      children: _jsxs(_components.span, {
                                        style: {
                                          top: "-2.357em",
                                          marginLeft: "-0.0359em",
                                          marginRight: "0.0714em"
                                        },
                                        children: [_jsx(_components.span, {
                                          className: "pstrut",
                                          style: {
                                            height: "2.5em"
                                          }
                                        }), _jsx(_components.span, {
                                          className: "sizing reset-size3 size1 mtight",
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
                                        height: "0.2025em"
                                      },
                                      children: _jsx(_components.span, {})
                                    })
                                  })]
                                })
                              })]
                            }), _jsx(_components.span, {
                              className: "mpunct mtight",
                              children: ","
                            }), _jsxs(_components.span, {
                              className: "mord mtight",
                              children: [_jsx(_components.span, {
                                className: "mord mathnormal mtight",
                                style: {
                                  marginRight: "0.0359em"
                                },
                                children: "y"
                              }), _jsx(_components.span, {
                                className: "msupsub",
                                children: _jsxs(_components.span, {
                                  className: "vlist-t vlist-t2",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist-r",
                                    children: [_jsx(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "0.2963em"
                                      },
                                      children: _jsxs(_components.span, {
                                        style: {
                                          top: "-2.357em",
                                          marginLeft: "-0.0359em",
                                          marginRight: "0.0714em"
                                        },
                                        children: [_jsx(_components.span, {
                                          className: "pstrut",
                                          style: {
                                            height: "2.5em"
                                          }
                                        }), _jsx(_components.span, {
                                          className: "sizing reset-size3 size1 mtight",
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
                                        height: "0.143em"
                                      },
                                      children: _jsx(_components.span, {})
                                    })
                                  })]
                                })
                              })]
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
                        height: "0.2918em"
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
              children: "+"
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
                height: "1.2267em",
                verticalAlign: "-0.3831em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "a"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.8436em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-2.453em",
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
                            children: _jsxs(_components.span, {
                              className: "mord mtight",
                              children: [_jsx(_components.span, {
                                className: "mord mathnormal mtight",
                                style: {
                                  marginRight: "0.0359em"
                                },
                                children: "y"
                              }), _jsx(_components.span, {
                                className: "msupsub",
                                children: _jsxs(_components.span, {
                                  className: "vlist-t vlist-t2",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist-r",
                                    children: [_jsx(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "0.3448em"
                                      },
                                      children: _jsxs(_components.span, {
                                        style: {
                                          top: "-2.3567em",
                                          marginLeft: "-0.0359em",
                                          marginRight: "0.0714em"
                                        },
                                        children: [_jsx(_components.span, {
                                          className: "pstrut",
                                          style: {
                                            height: "2.5em"
                                          }
                                        }), _jsx(_components.span, {
                                          className: "sizing reset-size3 size1 mtight",
                                          children: _jsx(_components.span, {
                                            className: "mord mathnormal mtight",
                                            style: {
                                              marginRight: "0.1389em"
                                            },
                                            children: "T"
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
                                        height: "0.1433em"
                                      },
                                      children: _jsx(_components.span, {})
                                    })
                                  })]
                                })
                              })]
                            })
                          })
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.113em",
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
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "stop"
                              })
                            })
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
                        height: "0.3831em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "They change initialization and termination, not the core recurrence."
    }), "\n", _jsx(_components.p, {
      children: "During probabilistic training, the CRF defines"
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
                  children: "p"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "y"
                }), _jsx(_components.mo, {
                  children: "∣"
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.mfrac, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "exp"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mo, {
                        fence: "true",
                        children: "("
                      }), _jsxs(_components.munderover, {
                        children: [_jsx(_components.mo, {
                          children: "∑"
                        }), _jsxs(_components.mrow, {
                          children: [_jsx(_components.mi, {
                            children: "t"
                          }), _jsx(_components.mo, {
                            children: "="
                          }), _jsx(_components.mn, {
                            children: "1"
                          })]
                        }), _jsx(_components.mi, {
                          children: "T"
                        })]
                      }), _jsxs(_components.msub, {
                        children: [_jsx(_components.mi, {
                          children: "s"
                        }), _jsx(_components.mi, {
                          children: "t"
                        })]
                      }), _jsx(_components.mo, {
                        stretchy: "false",
                        children: "("
                      }), _jsxs(_components.msub, {
                        children: [_jsx(_components.mi, {
                          children: "y"
                        }), _jsx(_components.mi, {
                          children: "t"
                        })]
                      }), _jsx(_components.mo, {
                        separator: "true",
                        children: ","
                      }), _jsx(_components.mi, {
                        mathvariant: "bold",
                        children: "x"
                      }), _jsx(_components.mo, {
                        stretchy: "false",
                        children: ")"
                      }), _jsx(_components.mo, {
                        children: "+"
                      }), _jsxs(_components.munderover, {
                        children: [_jsx(_components.mo, {
                          children: "∑"
                        }), _jsxs(_components.mrow, {
                          children: [_jsx(_components.mi, {
                            children: "t"
                          }), _jsx(_components.mo, {
                            children: "="
                          }), _jsx(_components.mn, {
                            children: "2"
                          })]
                        }), _jsx(_components.mi, {
                          children: "T"
                        })]
                      }), _jsxs(_components.msub, {
                        children: [_jsx(_components.mi, {
                          children: "A"
                        }), _jsxs(_components.mrow, {
                          children: [_jsxs(_components.msub, {
                            children: [_jsx(_components.mi, {
                              children: "y"
                            }), _jsxs(_components.mrow, {
                              children: [_jsx(_components.mi, {
                                children: "t"
                              }), _jsx(_components.mo, {
                                children: "−"
                              }), _jsx(_components.mn, {
                                children: "1"
                              })]
                            })]
                          }), _jsx(_components.mo, {
                            separator: "true",
                            children: ","
                          }), _jsxs(_components.msub, {
                            children: [_jsx(_components.mi, {
                              children: "y"
                            }), _jsx(_components.mi, {
                              children: "t"
                            })]
                          })]
                        })]
                      }), _jsx(_components.mo, {
                        fence: "true",
                        children: ")"
                      })]
                    })]
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "Z"
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: "("
                    }), _jsx(_components.mi, {
                      mathvariant: "bold",
                      children: "x"
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: ")"
                    })]
                  })]
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "p(\\mathbf{y}\\mid\\mathbf{x})\n=\n\\frac{\n\\exp\\left(\n\\sum_{t=1}^{T}\ns_t(y_t,\\mathbf{x})\n+\n\\sum_{t=2}^{T}\nA_{y_{t-1},y_t}\n\\right)\n}{\nZ(\\mathbf{x})\n},"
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "p"
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathbf",
              style: {
                marginRight: "0.016em"
              },
              children: "y"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            }), _jsx(_components.span, {
              className: "mrel",
              children: "∣"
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "3.126em",
                verticalAlign: "-0.936em"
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
                        height: "2.19em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-2.464em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3.15em"
                          }
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.0715em"
                            },
                            children: "Z"
                          }), _jsx(_components.span, {
                            className: "mopen",
                            children: "("
                          }), _jsx(_components.span, {
                            className: "mord mathbf",
                            children: "x"
                          }), _jsx(_components.span, {
                            className: "mclose",
                            children: ")"
                          })]
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.38em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3.15em"
                          }
                        }), _jsx(_components.span, {
                          className: "frac-line",
                          style: {
                            borderBottomWidth: "0.04em"
                          }
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-4.19em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3.15em"
                          }
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsx(_components.span, {
                            className: "mop",
                            children: "exp"
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.1667em"
                            }
                          }), _jsxs(_components.span, {
                            className: "minner",
                            children: [_jsx(_components.span, {
                              className: "mopen delimcenter",
                              style: {
                                top: "0em"
                              },
                              children: _jsx(_components.span, {
                                className: "delimsizing size2",
                                children: "("
                              })
                            }), _jsxs(_components.span, {
                              className: "mop",
                              children: [_jsx(_components.span, {
                                className: "mop op-symbol small-op",
                                style: {
                                  position: "relative",
                                  top: "0em"
                                },
                                children: "∑"
                              }), _jsx(_components.span, {
                                className: "msupsub",
                                children: _jsxs(_components.span, {
                                  className: "vlist-t vlist-t2",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist-r",
                                    children: [_jsxs(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "0.9812em"
                                      },
                                      children: [_jsxs(_components.span, {
                                        style: {
                                          top: "-2.4003em",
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
                                          children: _jsxs(_components.span, {
                                            className: "mord mtight",
                                            children: [_jsx(_components.span, {
                                              className: "mord mathnormal mtight",
                                              children: "t"
                                            }), _jsx(_components.span, {
                                              className: "mrel mtight",
                                              children: "="
                                            }), _jsx(_components.span, {
                                              className: "mord mtight",
                                              children: "1"
                                            })]
                                          })
                                        })]
                                      }), _jsxs(_components.span, {
                                        style: {
                                          top: "-3.2029em",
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
                                                marginRight: "0.1389em"
                                              },
                                              children: "T"
                                            })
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
                                        height: "0.2997em"
                                      },
                                      children: _jsx(_components.span, {})
                                    })
                                  })]
                                })
                              })]
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.1667em"
                              }
                            }), _jsxs(_components.span, {
                              className: "mord",
                              children: [_jsx(_components.span, {
                                className: "mord mathnormal",
                                children: "s"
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
                              className: "mopen",
                              children: "("
                            }), _jsxs(_components.span, {
                              className: "mord",
                              children: [_jsx(_components.span, {
                                className: "mord mathnormal",
                                style: {
                                  marginRight: "0.0359em"
                                },
                                children: "y"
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
                                          marginLeft: "-0.0359em",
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
                              className: "mpunct",
                              children: ","
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.1667em"
                              }
                            }), _jsx(_components.span, {
                              className: "mord mathbf",
                              children: "x"
                            }), _jsx(_components.span, {
                              className: "mclose",
                              children: ")"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mbin",
                              children: "+"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsxs(_components.span, {
                              className: "mop",
                              children: [_jsx(_components.span, {
                                className: "mop op-symbol small-op",
                                style: {
                                  position: "relative",
                                  top: "0em"
                                },
                                children: "∑"
                              }), _jsx(_components.span, {
                                className: "msupsub",
                                children: _jsxs(_components.span, {
                                  className: "vlist-t vlist-t2",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist-r",
                                    children: [_jsxs(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "0.9812em"
                                      },
                                      children: [_jsxs(_components.span, {
                                        style: {
                                          top: "-2.4003em",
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
                                          children: _jsxs(_components.span, {
                                            className: "mord mtight",
                                            children: [_jsx(_components.span, {
                                              className: "mord mathnormal mtight",
                                              children: "t"
                                            }), _jsx(_components.span, {
                                              className: "mrel mtight",
                                              children: "="
                                            }), _jsx(_components.span, {
                                              className: "mord mtight",
                                              children: "2"
                                            })]
                                          })
                                        })]
                                      }), _jsxs(_components.span, {
                                        style: {
                                          top: "-3.2029em",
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
                                                marginRight: "0.1389em"
                                              },
                                              children: "T"
                                            })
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
                                        height: "0.2997em"
                                      },
                                      children: _jsx(_components.span, {})
                                    })
                                  })]
                                })
                              })]
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.1667em"
                              }
                            }), _jsxs(_components.span, {
                              className: "mord",
                              children: [_jsx(_components.span, {
                                className: "mord mathnormal",
                                children: "A"
                              }), _jsx(_components.span, {
                                className: "msupsub",
                                children: _jsxs(_components.span, {
                                  className: "vlist-t vlist-t2",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist-r",
                                    children: [_jsx(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "0.1514em"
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
                                          children: _jsxs(_components.span, {
                                            className: "mord mtight",
                                            children: [_jsxs(_components.span, {
                                              className: "mord mtight",
                                              children: [_jsx(_components.span, {
                                                className: "mord mathnormal mtight",
                                                style: {
                                                  marginRight: "0.0359em"
                                                },
                                                children: "y"
                                              }), _jsx(_components.span, {
                                                className: "msupsub",
                                                children: _jsxs(_components.span, {
                                                  className: "vlist-t vlist-t2",
                                                  children: [_jsxs(_components.span, {
                                                    className: "vlist-r",
                                                    children: [_jsx(_components.span, {
                                                      className: "vlist",
                                                      style: {
                                                        height: "0.3173em"
                                                      },
                                                      children: _jsxs(_components.span, {
                                                        style: {
                                                          top: "-2.357em",
                                                          marginLeft: "-0.0359em",
                                                          marginRight: "0.0714em"
                                                        },
                                                        children: [_jsx(_components.span, {
                                                          className: "pstrut",
                                                          style: {
                                                            height: "2.5em"
                                                          }
                                                        }), _jsx(_components.span, {
                                                          className: "sizing reset-size3 size1 mtight",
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
                                                        height: "0.2025em"
                                                      },
                                                      children: _jsx(_components.span, {})
                                                    })
                                                  })]
                                                })
                                              })]
                                            }), _jsx(_components.span, {
                                              className: "mpunct mtight",
                                              children: ","
                                            }), _jsxs(_components.span, {
                                              className: "mord mtight",
                                              children: [_jsx(_components.span, {
                                                className: "mord mathnormal mtight",
                                                style: {
                                                  marginRight: "0.0359em"
                                                },
                                                children: "y"
                                              }), _jsx(_components.span, {
                                                className: "msupsub",
                                                children: _jsxs(_components.span, {
                                                  className: "vlist-t vlist-t2",
                                                  children: [_jsxs(_components.span, {
                                                    className: "vlist-r",
                                                    children: [_jsx(_components.span, {
                                                      className: "vlist",
                                                      style: {
                                                        height: "0.2963em"
                                                      },
                                                      children: _jsxs(_components.span, {
                                                        style: {
                                                          top: "-2.357em",
                                                          marginLeft: "-0.0359em",
                                                          marginRight: "0.0714em"
                                                        },
                                                        children: [_jsx(_components.span, {
                                                          className: "pstrut",
                                                          style: {
                                                            height: "2.5em"
                                                          }
                                                        }), _jsx(_components.span, {
                                                          className: "sizing reset-size3 size1 mtight",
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
                                                        height: "0.143em"
                                                      },
                                                      children: _jsx(_components.span, {})
                                                    })
                                                  })]
                                                })
                                              })]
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
                                        height: "0.2918em"
                                      },
                                      children: _jsx(_components.span, {})
                                    })
                                  })]
                                })
                              })]
                            }), _jsx(_components.span, {
                              className: "mclose delimcenter",
                              style: {
                                top: "0em"
                              },
                              children: _jsx(_components.span, {
                                className: "delimsizing size2",
                                children: ")"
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
                        height: "0.936em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              }), _jsx(_components.span, {
                className: "mclose nulldelimiter"
              })]
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "where"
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
                  children: "Z"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.munder, {
                  children: [_jsx(_components.mo, {
                    children: "∑"
                  }), _jsxs(_components.msup, {
                    children: [_jsx(_components.mi, {
                      mathvariant: "bold",
                      children: "y"
                    }), _jsx(_components.mo, {
                      mathvariant: "normal",
                      lspace: "0em",
                      rspace: "0em",
                      children: "′"
                    })]
                  })]
                }), _jsx(_components.mi, {
                  children: "exp"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  fence: "true",
                  stretchy: "true",
                  minsize: "1.2em",
                  maxsize: "1.2em",
                  children: "("
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "Score"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsxs(_components.msup, {
                  children: [_jsx(_components.mi, {
                    mathvariant: "bold",
                    children: "y"
                  }), _jsx(_components.mo, {
                    mathvariant: "normal",
                    lspace: "0em",
                    rspace: "0em",
                    children: "′"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  fence: "true",
                  stretchy: "true",
                  minsize: "1.2em",
                  maxsize: "1.2em",
                  children: ")"
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "Z(\\mathbf{x})\n=\n\\sum_{\\mathbf{y}'}\n\\exp\\bigl(\\operatorname{Score}(\\mathbf{x},\\mathbf{y}')\\bigr)."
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0715em"
              },
              children: "Z"
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "2.4801em",
                verticalAlign: "-1.4301em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "1.05em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-1.856em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsx(_components.span, {
                          className: "mord mtight",
                          children: _jsxs(_components.span, {
                            className: "mord mtight",
                            children: [_jsx(_components.span, {
                              className: "mord mathbf mtight",
                              style: {
                                marginRight: "0.016em"
                              },
                              children: "y"
                            }), _jsx(_components.span, {
                              className: "msupsub",
                              children: _jsx(_components.span, {
                                className: "vlist-t",
                                children: _jsx(_components.span, {
                                  className: "vlist-r",
                                  children: _jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.6828em"
                                    },
                                    children: _jsxs(_components.span, {
                                      style: {
                                        top: "-2.786em",
                                        marginRight: "0.0714em"
                                      },
                                      children: [_jsx(_components.span, {
                                        className: "pstrut",
                                        style: {
                                          height: "2.5em"
                                        }
                                      }), _jsx(_components.span, {
                                        className: "sizing reset-size3 size1 mtight",
                                        children: _jsx(_components.span, {
                                          className: "mord mtight",
                                          children: _jsx(_components.span, {
                                            className: "mord mtight",
                                            children: "′"
                                          })
                                        })
                                      })]
                                    })
                                  })
                                })
                              })
                            })]
                          })
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3.05em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop op-symbol large-op",
                          children: "∑"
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
                      height: "1.4301em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mop",
              children: "exp"
            }), _jsx(_components.span, {
              className: "mopen",
              children: _jsx(_components.span, {
                className: "delimsizing size1",
                children: "("
              })
            }), _jsx(_components.span, {
              className: "mop",
              children: _jsx(_components.span, {
                className: "mord mathrm",
                children: "Score"
              })
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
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
                className: "mord mathbf",
                style: {
                  marginRight: "0.016em"
                },
                children: "y"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsx(_components.span, {
                  className: "vlist-t",
                  children: _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.8019em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-3.113em",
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
                              className: "mord mtight",
                              children: "′"
                            })
                          })
                        })]
                      })
                    })
                  })
                })
              })]
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mclose",
              children: _jsx(_components.span, {
                className: "delimsizing size1",
                children: ")"
              })
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["The normalizer ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  children: "Z"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "Z(\\mathbf{x})"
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
              style: {
                marginRight: "0.0715em"
              },
              children: "Z"
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            })]
          })
        })]
      }), " is essential for likelihoods, but it does not affect\nthe most likely sequence for a fixed input. Since the exponential is monotone and\nthe denominator is shared by every candidate, MAP decoding reduces to maximizing\nthe unnormalized score."]
    }), "\n", _jsx(EquationNote, {
      children: _jsxs(_components.p, {
        children: ["The emission notation includes ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    mathvariant: "bold",
                    children: "x"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "\\mathbf{x}"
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
                  height: "0.4444em"
                }
              }), _jsx(_components.span, {
                className: "mord mathbf",
                children: "x"
              })]
            })
          })]
        }), " to remind us that an encoder may use\nthe whole input sentence. The ", _jsx(_components.em, {
          children: "label-side"
        }), " dependency is still first order:\nthe future only needs to know the current label."]
      })
    }), "\n", _jsx(_components.h2, {
      id: "why-brute-force-is-intractable",
      children: "Why brute force is intractable"
    }), "\n", _jsxs(_components.p, {
      children: ["There are ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsxs(_components.msup, {
                  children: [_jsx(_components.mi, {
                    children: "K"
                  }), _jsx(_components.mi, {
                    children: "T"
                  })]
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "K^T"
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
                height: "0.8413em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0715em"
                },
                children: "K"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsx(_components.span, {
                  className: "vlist-t",
                  children: _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.8413em"
                      },
                      children: _jsxs(_components.span, {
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
                            className: "mord mathnormal mtight",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "T"
                          })
                        })]
                      })
                    })
                  })
                })
              })]
            })]
          })
        })]
      }), " possible label sequences. With nine labels and a sentence of 40\ntokens, exhaustive search considers ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsxs(_components.msup, {
                  children: [_jsx(_components.mn, {
                    children: "9"
                  }), _jsx(_components.mn, {
                    children: "40"
                  })]
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "9^{40}"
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
                height: "0.8141em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord",
                children: "9"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsx(_components.span, {
                  className: "vlist-t",
                  children: _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.8141em"
                      },
                      children: _jsxs(_components.span, {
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
                            children: _jsx(_components.span, {
                              className: "mord mtight",
                              children: "40"
                            })
                          })
                        })]
                      })
                    })
                  })
                })
              })]
            })]
          })
        })]
      }), ", roughly ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mn, {
                  children: "1.5"
                }), _jsx(_components.mo, {
                  children: "×"
                }), _jsxs(_components.msup, {
                  children: [_jsx(_components.mn, {
                    children: "10"
                  }), _jsx(_components.mn, {
                    children: "38"
                  })]
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "1.5\\times10^{38}"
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
                height: "0.7278em",
                verticalAlign: "-0.0833em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "1.5"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2222em"
              }
            }), _jsx(_components.span, {
              className: "mbin",
              children: "×"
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
                height: "0.8141em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "1"
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord",
                children: "0"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsx(_components.span, {
                  className: "vlist-t",
                  children: _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.8141em"
                      },
                      children: _jsxs(_components.span, {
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
                            children: _jsx(_components.span, {
                              className: "mord mtight",
                              children: "38"
                            })
                          })
                        })]
                      })
                    })
                  })
                })
              })]
            })]
          })]
        })]
      }), ",\npaths. Scoring a path is cheap; enumerating the paths is impossible."]
    }), "\n", _jsxs(_components.p, {
      children: ["The layered graph below makes the redundancy visible. Every path reaching label\n", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "j"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "j"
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
                height: "0.854em",
                verticalAlign: "-0.1944em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            })]
          })
        })]
      }), " at time ", _jsxs(_components.span, {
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
      }), " has the same set of outgoing transitions. If two such prefixes\nhave scores 12.4 and 10.1, extending the weaker prefix with any identical suffix\nkeeps it 2.3 points behind. It can never recover."]
    }), "\n", _jsx(Figure, {
      number: "1",
      caption: "A linear-chain CRF as a layered directed acyclic graph. Viterbi keeps one winning incoming edge per node, then recovers the global path by following those edges backward.",
      children: _jsxs("div", {
        className: "crf-lattice",
        role: "img",
        "aria-label": "Four token layers with three labels in each layer and a highlighted best path",
        children: [_jsxs("div", {
          className: "crf-lattice-column",
          children: [_jsx("span", {
            className: "crf-lattice-token",
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsxs(_components.msub, {
                        children: [_jsx(_components.mi, {
                          children: "x"
                        }), _jsx(_components.mn, {
                          children: "1"
                        })]
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "x_1"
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
                      children: "x"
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
                })
              })]
            })
          }), _jsx("i", {
            className: "is-path",
            children: "B"
          }), _jsx("i", {
            children: "I"
          }), _jsx("i", {
            children: "O"
          })]
        }), _jsx("span", {
          className: "crf-lattice-edges",
          "aria-hidden": "true",
          children: "⟶"
        }), _jsxs("div", {
          className: "crf-lattice-column",
          children: [_jsx("span", {
            className: "crf-lattice-token",
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsxs(_components.msub, {
                        children: [_jsx(_components.mi, {
                          children: "x"
                        }), _jsx(_components.mn, {
                          children: "2"
                        })]
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "x_2"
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
                      children: "x"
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
                })
              })]
            })
          }), _jsx("i", {
            children: "B"
          }), _jsx("i", {
            className: "is-path",
            children: "I"
          }), _jsx("i", {
            children: "O"
          })]
        }), _jsx("span", {
          className: "crf-lattice-edges",
          "aria-hidden": "true",
          children: "⟶"
        }), _jsxs("div", {
          className: "crf-lattice-column",
          children: [_jsx("span", {
            className: "crf-lattice-token",
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsxs(_components.msub, {
                        children: [_jsx(_components.mi, {
                          children: "x"
                        }), _jsx(_components.mn, {
                          children: "3"
                        })]
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "x_3"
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
                      children: "x"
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
                                  children: "3"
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
            })
          }), _jsx("i", {
            children: "B"
          }), _jsx("i", {
            className: "is-path",
            children: "I"
          }), _jsx("i", {
            children: "O"
          })]
        }), _jsx("span", {
          className: "crf-lattice-edges",
          "aria-hidden": "true",
          children: "⟶"
        }), _jsxs("div", {
          className: "crf-lattice-column",
          children: [_jsx("span", {
            className: "crf-lattice-token",
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsxs(_components.msub, {
                        children: [_jsx(_components.mi, {
                          children: "x"
                        }), _jsx(_components.mn, {
                          children: "4"
                        })]
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "x_4"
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
                      children: "x"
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
                                  children: "4"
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
            })
          }), _jsx("i", {
            children: "B"
          }), _jsx("i", {
            children: "I"
          }), _jsx("i", {
            className: "is-path",
            children: "O"
          })]
        })]
      })
    }), "\n", _jsx(Definition, {
      term: "Optimal substructure",
      children: _jsxs(_components.p, {
        children: ["If the highest-scoring complete path ends in label ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "j"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "j"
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
                  height: "0.854em",
                  verticalAlign: "-0.1944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              })]
            })
          })]
        }), " at time ", _jsxs(_components.span, {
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
        }), ", then its\nprefix ending at any earlier position must also be the highest-scoring prefix among\npaths with that same endpoint. Otherwise we could replace the prefix with a better\none and improve the complete path, a contradiction."]
      })
    }), "\n", _jsx(_components.h2, {
      id: "dynamic-programming-decomposition",
      children: "Dynamic-programming decomposition"
    }), "\n", _jsx(_components.p, {
      children: "Define the Viterbi state"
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
                    children: "δ"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.munder, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "max"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    })]
                  }), _jsx(_components.mstyle, {
                    scriptlevel: "1",
                    children: _jsxs(_components.mtable, {
                      rowspacing: "0.1em",
                      columnalign: "center",
                      columnspacing: "1em",
                      children: [_jsx(_components.mtr, {
                        children: _jsx(_components.mtd, {
                          children: _jsx(_components.mstyle, {
                            scriptlevel: "1",
                            displaystyle: "false",
                            children: _jsxs(_components.mrow, {
                              children: [_jsxs(_components.msub, {
                                children: [_jsx(_components.mi, {
                                  children: "y"
                                }), _jsx(_components.mn, {
                                  children: "1"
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
                                  children: "y"
                                }), _jsxs(_components.mrow, {
                                  children: [_jsx(_components.mi, {
                                    children: "t"
                                  }), _jsx(_components.mo, {
                                    children: "−"
                                  }), _jsx(_components.mn, {
                                    children: "1"
                                  })]
                                })]
                              })]
                            })
                          })
                        })
                      }), _jsx(_components.mtr, {
                        children: _jsx(_components.mtd, {
                          children: _jsx(_components.mstyle, {
                            scriptlevel: "1",
                            displaystyle: "false",
                            children: _jsxs(_components.mrow, {
                              children: [_jsxs(_components.msub, {
                                children: [_jsx(_components.mi, {
                                  children: "y"
                                }), _jsx(_components.mi, {
                                  children: "t"
                                })]
                              }), _jsx(_components.mo, {
                                children: "="
                              }), _jsx(_components.mi, {
                                children: "j"
                              })]
                            })
                          })
                        })
                      })]
                    })
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "Score"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "x"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mn, {
                      children: "1"
                    }), _jsx(_components.mo, {
                      children: ":"
                    }), _jsx(_components.mi, {
                      children: "t"
                    })]
                  })]
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "y"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mn, {
                      children: "1"
                    }), _jsx(_components.mo, {
                      children: ":"
                    }), _jsx(_components.mi, {
                      children: "t"
                    })]
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\delta_t(j)\n=\n\\max_{\\substack{y_1,\\ldots,y_{t-1}\\\\y_t=j}}\n\\operatorname{Score}(x_{1:t}, y_{1:t})."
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0379em"
                },
                children: "δ"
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
                          marginLeft: "-0.0379em",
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "2.0569em",
                verticalAlign: "-1.3069em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "0.4306em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-2.1385em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsx(_components.span, {
                          className: "mord mtight",
                          children: _jsx(_components.span, {
                            className: "mord mtight",
                            children: _jsx(_components.span, {
                              className: "mtable",
                              children: _jsx(_components.span, {
                                className: "col-align-c",
                                children: _jsxs(_components.span, {
                                  className: "vlist-t vlist-t2",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist-r",
                                    children: [_jsxs(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "0.9935em"
                                      },
                                      children: [_jsxs(_components.span, {
                                        style: {
                                          top: "-3.263em"
                                        },
                                        children: [_jsx(_components.span, {
                                          className: "pstrut",
                                          style: {
                                            height: "2.7em"
                                          }
                                        }), _jsxs(_components.span, {
                                          className: "mord mtight",
                                          children: [_jsxs(_components.span, {
                                            className: "mord mtight",
                                            children: [_jsx(_components.span, {
                                              className: "mord mathnormal mtight",
                                              style: {
                                                marginRight: "0.0359em"
                                              },
                                              children: "y"
                                            }), _jsx(_components.span, {
                                              className: "msupsub",
                                              children: _jsxs(_components.span, {
                                                className: "vlist-t vlist-t2",
                                                children: [_jsxs(_components.span, {
                                                  className: "vlist-r",
                                                  children: [_jsx(_components.span, {
                                                    className: "vlist",
                                                    style: {
                                                      height: "0.3173em"
                                                    },
                                                    children: _jsxs(_components.span, {
                                                      style: {
                                                        top: "-2.357em",
                                                        marginLeft: "-0.0359em",
                                                        marginRight: "0.0714em"
                                                      },
                                                      children: [_jsx(_components.span, {
                                                        className: "pstrut",
                                                        style: {
                                                          height: "2.5em"
                                                        }
                                                      }), _jsx(_components.span, {
                                                        className: "sizing reset-size3 size1 mtight",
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
                                                      height: "0.143em"
                                                    },
                                                    children: _jsx(_components.span, {})
                                                  })
                                                })]
                                              })
                                            })]
                                          }), _jsx(_components.span, {
                                            className: "mpunct mtight",
                                            children: ","
                                          }), _jsx(_components.span, {
                                            className: "minner mtight",
                                            children: "…"
                                          }), _jsx(_components.span, {
                                            className: "mpunct mtight",
                                            children: ","
                                          }), _jsxs(_components.span, {
                                            className: "mord mtight",
                                            children: [_jsx(_components.span, {
                                              className: "mord mathnormal mtight",
                                              style: {
                                                marginRight: "0.0359em"
                                              },
                                              children: "y"
                                            }), _jsx(_components.span, {
                                              className: "msupsub",
                                              children: _jsxs(_components.span, {
                                                className: "vlist-t vlist-t2",
                                                children: [_jsxs(_components.span, {
                                                  className: "vlist-r",
                                                  children: [_jsx(_components.span, {
                                                    className: "vlist",
                                                    style: {
                                                      height: "0.3173em"
                                                    },
                                                    children: _jsxs(_components.span, {
                                                      style: {
                                                        top: "-2.357em",
                                                        marginLeft: "-0.0359em",
                                                        marginRight: "0.0714em"
                                                      },
                                                      children: [_jsx(_components.span, {
                                                        className: "pstrut",
                                                        style: {
                                                          height: "2.5em"
                                                        }
                                                      }), _jsx(_components.span, {
                                                        className: "sizing reset-size3 size1 mtight",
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
                                                      height: "0.2025em"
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
                                          top: "-2.4009em"
                                        },
                                        children: [_jsx(_components.span, {
                                          className: "pstrut",
                                          style: {
                                            height: "2.7em"
                                          }
                                        }), _jsxs(_components.span, {
                                          className: "mord mtight",
                                          children: [_jsxs(_components.span, {
                                            className: "mord mtight",
                                            children: [_jsx(_components.span, {
                                              className: "mord mathnormal mtight",
                                              style: {
                                                marginRight: "0.0359em"
                                              },
                                              children: "y"
                                            }), _jsx(_components.span, {
                                              className: "msupsub",
                                              children: _jsxs(_components.span, {
                                                className: "vlist-t vlist-t2",
                                                children: [_jsxs(_components.span, {
                                                  className: "vlist-r",
                                                  children: [_jsx(_components.span, {
                                                    className: "vlist",
                                                    style: {
                                                      height: "0.2963em"
                                                    },
                                                    children: _jsxs(_components.span, {
                                                      style: {
                                                        top: "-2.357em",
                                                        marginLeft: "-0.0359em",
                                                        marginRight: "0.0714em"
                                                      },
                                                      children: [_jsx(_components.span, {
                                                        className: "pstrut",
                                                        style: {
                                                          height: "2.5em"
                                                        }
                                                      }), _jsx(_components.span, {
                                                        className: "sizing reset-size3 size1 mtight",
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
                                                      height: "0.143em"
                                                    },
                                                    children: _jsx(_components.span, {})
                                                  })
                                                })]
                                              })
                                            })]
                                          }), _jsx(_components.span, {
                                            className: "mrel mtight",
                                            children: "="
                                          }), _jsx(_components.span, {
                                            className: "mord mathnormal mtight",
                                            style: {
                                              marginRight: "0.0572em"
                                            },
                                            children: "j"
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
                                        height: "0.4935em"
                                      },
                                      children: _jsx(_components.span, {})
                                    })
                                  })]
                                })
                              })
                            })
                          })
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop",
                          children: "max"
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
                      height: "1.3069em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mop",
              children: _jsx(_components.span, {
                className: "mord mathrm",
                children: "Score"
              })
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "x"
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
                          children: _jsxs(_components.span, {
                            className: "mord mtight",
                            children: [_jsx(_components.span, {
                              className: "mord mtight",
                              children: "1"
                            }), _jsx(_components.span, {
                              className: "mrel mtight",
                              children: ":"
                            }), _jsx(_components.span, {
                              className: "mord mathnormal mtight",
                              children: "t"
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
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0359em"
                },
                children: "y"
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
                          marginLeft: "-0.0359em",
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
                              className: "mord mtight",
                              children: "1"
                            }), _jsx(_components.span, {
                              className: "mrel mtight",
                              children: ":"
                            }), _jsx(_components.span, {
                              className: "mord mathnormal mtight",
                              children: "t"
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
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["In words, ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "δ"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\delta_t(j)"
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
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0379em"
                },
                children: "δ"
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
                          marginLeft: "-0.0379em",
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            })]
          })
        })]
      }), " is the score of the best prefix through position ", _jsxs(_components.span, {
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
      }), "\n", _jsxs(_components.strong, {
        children: ["subject to ending with label ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "j"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "j"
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
                  height: "0.854em",
                  verticalAlign: "-0.1944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              })]
            })
          })]
        })]
      }), ". This final condition is what makes the state\nsufficient. A single global best prefix is not enough because different end labels\noffer different transition scores at the next position."]
    }), "\n", _jsx(_components.p, {
      children: "With start scores, initialization is"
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
                    children: "δ"
                  }), _jsx(_components.mn, {
                    children: "1"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msubsup, {
                  children: [_jsx(_components.mi, {
                    children: "a"
                  }), _jsx(_components.mi, {
                    children: "j"
                  }), _jsx(_components.mtext, {
                    children: "start"
                  })]
                }), _jsx(_components.mo, {
                  children: "+"
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "s"
                  }), _jsx(_components.mn, {
                    children: "1"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\delta_1(j)\n=\na^{\\text{start}}_j + s_1(j,\\mathbf{x})."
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0379em"
                },
                children: "δ"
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
                          marginLeft: "-0.0379em",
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
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "1.2267em",
                verticalAlign: "-0.3831em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "a"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.8436em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-2.453em",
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
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.113em",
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
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "start"
                              })
                            })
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
                        height: "0.3831em"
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
              children: "+"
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
                children: "s"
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
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["There is no previous ordinary label at ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  children: "t"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mn, {
                  children: "1"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "t=1"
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
                height: "0.6151em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "t"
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
                height: "0.6444em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "1"
            })]
          })]
        })]
      }), ", so no entry from ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "A"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "A"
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
              children: "A"
            })]
          })
        })]
      }), " is used."]
    }), "\n", _jsx(_components.h3, {
      id: "derivation-of-the-recurrence",
      children: "Derivation of the recurrence"
    }), "\n", _jsxs(_components.p, {
      children: ["Suppose the current label at position ", _jsxs(_components.span, {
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
      }), " is fixed to ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "j"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "j"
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
                height: "0.854em",
                verticalAlign: "-0.1944em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            })]
          })
        })]
      }), ". The preceding label\nmust be some ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "i"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "i"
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
                height: "0.6595em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "i"
            })]
          })
        })]
      }), ". A candidate path is composed of:"]
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsxs(_components.li, {
        children: ["the best prefix ending in ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "i"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "i"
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
                  height: "0.6595em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              })]
            })
          })]
        }), ", with score ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "δ"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "t"
                      }), _jsx(_components.mo, {
                        children: "−"
                      }), _jsx(_components.mn, {
                        children: "1"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "i"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "\\delta_{t-1}(i)"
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
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  style: {
                    marginRight: "0.0379em"
                  },
                  children: "δ"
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
                            marginLeft: "-0.0379em",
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
              }), _jsx(_components.span, {
                className: "mopen",
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              })]
            })
          })]
        }), ";"]
      }), "\n", _jsxs(_components.li, {
        children: ["the transition from ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "i"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "i"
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
                  height: "0.6595em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              })]
            })
          })]
        }), " to ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "j"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "j"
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
                  height: "0.854em",
                  verticalAlign: "-0.1944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              })]
            })
          })]
        }), ", with score ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "A"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "i"
                      }), _jsx(_components.mi, {
                        children: "j"
                      })]
                    })]
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "A_{ij}"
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
                  height: "0.9694em",
                  verticalAlign: "-0.2861em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "A"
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
              })]
            })
          })]
        }), ";"]
      }), "\n", _jsxs(_components.li, {
        children: ["the current emission, with score ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "s"
                    }), _jsx(_components.mi, {
                      children: "t"
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "j"
                  }), _jsx(_components.mo, {
                    separator: "true",
                    children: ","
                  }), _jsx(_components.mi, {
                    mathvariant: "bold",
                    children: "x"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "s_t(j,\\mathbf{x})"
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
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "s"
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
                className: "mopen",
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              }), _jsx(_components.span, {
                className: "mpunct",
                children: ","
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.1667em"
                }
              }), _jsx(_components.span, {
                className: "mord mathbf",
                children: "x"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              })]
            })
          })]
        }), "."]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "Maximizing over the only unresolved boundary label gives"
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
                    children: "δ"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.munder, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "max"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    })]
                  }), _jsx(_components.mi, {
                    children: "i"
                  })]
                }), _jsxs(_components.mrow, {
                  children: [_jsx(_components.mo, {
                    fence: "true",
                    children: "["
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "δ"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "t"
                      }), _jsx(_components.mo, {
                        children: "−"
                      }), _jsx(_components.mn, {
                        children: "1"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "i"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  }), _jsx(_components.mo, {
                    children: "+"
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "A"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "i"
                      }), _jsx(_components.mi, {
                        children: "j"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    children: "+"
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "s"
                    }), _jsx(_components.mi, {
                      children: "t"
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "j"
                  }), _jsx(_components.mo, {
                    separator: "true",
                    children: ","
                  }), _jsx(_components.mi, {
                    mathvariant: "bold",
                    children: "x"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  }), _jsx(_components.mo, {
                    fence: "true",
                    children: "]"
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\delta_t(j)\n=\n\\max_i\n\\left[\n\\delta_{t-1}(i)\n+\nA_{ij}\n+\ns_t(j,\\mathbf{x})\n\\right]."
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0379em"
                },
                children: "δ"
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
                          marginLeft: "-0.0379em",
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "1.4777em",
                verticalAlign: "-0.7277em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "0.4306em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-2.3723em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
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
                        top: "-3em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop",
                          children: "max"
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
                      height: "0.7277em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "minner",
              children: [_jsx(_components.span, {
                className: "mopen delimcenter",
                style: {
                  top: "0em"
                },
                children: "["
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  style: {
                    marginRight: "0.0379em"
                  },
                  children: "δ"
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
                            marginLeft: "-0.0379em",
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
              }), _jsx(_components.span, {
                className: "mopen",
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsx(_components.span, {
                className: "mbin",
                children: "+"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "A"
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
                  marginRight: "0.2222em"
                }
              }), _jsx(_components.span, {
                className: "mbin",
                children: "+"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "s"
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
                className: "mopen",
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              }), _jsx(_components.span, {
                className: "mpunct",
                children: ","
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.1667em"
                }
              }), _jsx(_components.span, {
                className: "mord mathbf",
                children: "x"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              }), _jsx(_components.span, {
                className: "mclose delimcenter",
                style: {
                  top: "0em"
                },
                children: "]"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["Because the emission does not depend on ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "i"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "i"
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
                height: "0.6595em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "i"
            })]
          })
        })]
      }), ", an equivalent implementation is"]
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
                    children: "δ"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "s"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "+"
                }), _jsxs(_components.munder, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "max"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    })]
                  }), _jsx(_components.mi, {
                    children: "i"
                  })]
                }), _jsxs(_components.mrow, {
                  children: [_jsx(_components.mo, {
                    fence: "true",
                    children: "["
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "δ"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "t"
                      }), _jsx(_components.mo, {
                        children: "−"
                      }), _jsx(_components.mn, {
                        children: "1"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "i"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  }), _jsx(_components.mo, {
                    children: "+"
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "A"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "i"
                      }), _jsx(_components.mi, {
                        children: "j"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    fence: "true",
                    children: "]"
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\delta_t(j)\n=\ns_t(j,\\mathbf{x})\n+\n\\max_i\\left[\\delta_{t-1}(i)+A_{ij}\\right]."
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0379em"
                },
                children: "δ"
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
                          marginLeft: "-0.0379em",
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "s"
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2222em"
              }
            }), _jsx(_components.span, {
              className: "mbin",
              children: "+"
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
                height: "1.4777em",
                verticalAlign: "-0.7277em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "0.4306em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-2.3723em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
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
                        top: "-3em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop",
                          children: "max"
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
                      height: "0.7277em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "minner",
              children: [_jsx(_components.span, {
                className: "mopen delimcenter",
                style: {
                  top: "0em"
                },
                children: "["
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  style: {
                    marginRight: "0.0379em"
                  },
                  children: "δ"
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
                            marginLeft: "-0.0379em",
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
              }), _jsx(_components.span, {
                className: "mopen",
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsx(_components.span, {
                className: "mbin",
                children: "+"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "A"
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
                className: "mclose delimcenter",
                style: {
                  top: "0em"
                },
                children: "]"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "The explicit form is often easier to audit against tensor broadcasting."
    }), "\n", _jsx(Theorem, {
      title: "Viterbi invariant",
      children: _jsxs(_components.p, {
        children: ["After processing position ", _jsxs(_components.span, {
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
        }), ", ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "δ"
                    }), _jsx(_components.mi, {
                      children: "t"
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "j"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "\\delta_t(j)"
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
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  style: {
                    marginRight: "0.0379em"
                  },
                  children: "δ"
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
                            marginLeft: "-0.0379em",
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
                className: "mopen",
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              })]
            })
          })]
        }), " equals the maximum score of every\nlength-", _jsxs(_components.span, {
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
        }), " label sequence ending in ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "j"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "j"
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
                  height: "0.854em",
                  verticalAlign: "-0.1944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              })]
            })
          })]
        }), ", for every label ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "j"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "j"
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
                  height: "0.854em",
                  verticalAlign: "-0.1944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              })]
            })
          })]
        }), "."]
      })
    }), "\n", _jsx(Proof, {
      children: _jsxs(_components.p, {
        children: ["At ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsx(_components.mi, {
                    children: "t"
                  }), _jsx(_components.mo, {
                    children: "="
                  }), _jsx(_components.mn, {
                    children: "1"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "t=1"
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
                  height: "0.6151em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "t"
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
                  height: "0.6444em"
                }
              }), _jsx(_components.span, {
                className: "mord",
                children: "1"
              })]
            })]
          })]
        }), ", the only path ending in ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "j"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "j"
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
                  height: "0.854em",
                  verticalAlign: "-0.1944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              })]
            })
          })]
        }), " consists of the start transition and the\nfirst emission, so initialization is exact. Assume the claim holds at ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsx(_components.mi, {
                    children: "t"
                  }), _jsx(_components.mo, {
                    children: "−"
                  }), _jsx(_components.mn, {
                    children: "1"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "t-1"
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
                  height: "0.6984em",
                  verticalAlign: "-0.0833em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "t"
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
                children: "1"
              })]
            })]
          })]
        }), ".\nEvery path ending in ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "j"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "j"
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
                  height: "0.854em",
                  verticalAlign: "-0.1944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              })]
            })
          })]
        }), " at ", _jsxs(_components.span, {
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
        }), " arrives from exactly one previous label ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "i"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "i"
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
                  height: "0.6595em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              })]
            })
          })]
        }), ".\nFor a fixed ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "i"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "i"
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
                  height: "0.6595em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              })]
            })
          })]
        }), ", the induction hypothesis says ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "δ"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "t"
                      }), _jsx(_components.mo, {
                        children: "−"
                      }), _jsx(_components.mn, {
                        children: "1"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "i"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "\\delta_{t-1}(i)"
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
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  style: {
                    marginRight: "0.0379em"
                  },
                  children: "δ"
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
                            marginLeft: "-0.0379em",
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
              }), _jsx(_components.span, {
                className: "mopen",
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              })]
            })
          })]
        }), " is the best\npossible prefix. Adding ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "A"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "i"
                      }), _jsx(_components.mi, {
                        children: "j"
                      })]
                    })]
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "A_{ij}"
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
                  height: "0.9694em",
                  verticalAlign: "-0.2861em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "A"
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
              })]
            })
          })]
        }), " and ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "s"
                    }), _jsx(_components.mi, {
                      children: "t"
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "j"
                  }), _jsx(_components.mo, {
                    separator: "true",
                    children: ","
                  }), _jsx(_components.mi, {
                    mathvariant: "bold",
                    children: "x"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "s_t(j,\\mathbf{x})"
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
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "s"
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
                className: "mopen",
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              }), _jsx(_components.span, {
                className: "mpunct",
                children: ","
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.1667em"
                }
              }), _jsx(_components.span, {
                className: "mord mathbf",
                children: "x"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              })]
            })
          })]
        }), ", then maximizing over\nall ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "i"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "i"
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
                  height: "0.6595em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              })]
            })
          })]
        }), ", therefore considers the best member of every possible final-transition\ngroup. This is precisely the best path ending in ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "j"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "j"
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
                  height: "0.854em",
                  verticalAlign: "-0.1944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              })]
            })
          })]
        }), "."]
      })
    }), "\n", _jsx(_components.p, {
      children: "At the last position, include the stop score:"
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
                  children: [_jsxs(_components.mover, {
                    accent: "true",
                    children: [_jsx(_components.mi, {
                      children: "y"
                    }), _jsx(_components.mo, {
                      children: "^"
                    })]
                  }), _jsx(_components.mi, {
                    children: "T"
                  })]
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mi, {
                  children: "arg"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsxs(_components.munder, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "max"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    })]
                  }), _jsx(_components.mi, {
                    children: "j"
                  })]
                }), _jsxs(_components.mrow, {
                  children: [_jsx(_components.mo, {
                    fence: "true",
                    children: "["
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "δ"
                    }), _jsx(_components.mi, {
                      children: "T"
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "j"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  }), _jsx(_components.mo, {
                    children: "+"
                  }), _jsxs(_components.msubsup, {
                    children: [_jsx(_components.mi, {
                      children: "a"
                    }), _jsx(_components.mi, {
                      children: "j"
                    }), _jsx(_components.mtext, {
                      children: "stop"
                    })]
                  }), _jsx(_components.mo, {
                    fence: "true",
                    children: "]"
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\hat y_T\n=\n\\arg\\max_j\\left[\\delta_T(j)+a^{\\text{stop}}_j\\right]."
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
                height: "0.8889em",
                verticalAlign: "-0.1944em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord accent",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.6944em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "mord mathnormal",
                          style: {
                            marginRight: "0.0359em"
                          },
                          children: "y"
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "accent-body",
                          style: {
                            left: "-0.1944em"
                          },
                          children: _jsx(_components.span, {
                            className: "mord",
                            children: "^"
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
                        height: "0.1944em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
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
                          marginLeft: "-0.0359em",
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
                              marginRight: "0.1389em"
                            },
                            children: "T"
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
                height: "1.7752em",
                verticalAlign: "-0.8638em"
              }
            }), _jsxs(_components.span, {
              className: "mop",
              children: ["ar", _jsx(_components.span, {
                style: {
                  marginRight: "0.0139em"
                },
                children: "g"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "0.4306em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-2.3723em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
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
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop",
                          children: "max"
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
                      height: "0.8638em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "minner",
              children: [_jsx(_components.span, {
                className: "mopen delimcenter",
                style: {
                  top: "0em"
                },
                children: _jsx(_components.span, {
                  className: "delimsizing size1",
                  children: "["
                })
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  style: {
                    marginRight: "0.0379em"
                  },
                  children: "δ"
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
                            marginLeft: "-0.0379em",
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
                                marginRight: "0.1389em"
                              },
                              children: "T"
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
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsx(_components.span, {
                className: "mbin",
                children: "+"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "a"
                }), _jsx(_components.span, {
                  className: "msupsub",
                  children: _jsxs(_components.span, {
                    className: "vlist-t vlist-t2",
                    children: [_jsxs(_components.span, {
                      className: "vlist-r",
                      children: [_jsxs(_components.span, {
                        className: "vlist",
                        style: {
                          height: "0.9115em"
                        },
                        children: [_jsxs(_components.span, {
                          style: {
                            top: "-2.4231em",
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
                        }), _jsxs(_components.span, {
                          style: {
                            top: "-3.1809em",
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
                                className: "mord text mtight",
                                children: _jsx(_components.span, {
                                  className: "mord mtight",
                                  children: "stop"
                                })
                              })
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
                          height: "0.413em"
                        },
                        children: _jsx(_components.span, {})
                      })
                    })]
                  })
                })]
              }), _jsx(_components.span, {
                className: "mclose delimcenter",
                style: {
                  top: "0em"
                },
                children: _jsx(_components.span, {
                  className: "delimsizing size1",
                  children: "]"
                })
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "If start and stop scores are not modelled, use zero vectors."
    }), "\n", _jsx(_components.h2, {
      id: "backpointers",
      children: "Backpointers"
    }), "\n", _jsx(_components.p, {
      children: "The dynamic program above returns the best score, but a decoder needs the labels.\nAt every state, store which predecessor achieved the maximum:"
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
                    children: "ψ"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mi, {
                  children: "arg"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsxs(_components.munder, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "max"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    })]
                  }), _jsx(_components.mi, {
                    children: "i"
                  })]
                }), _jsxs(_components.mrow, {
                  children: [_jsx(_components.mo, {
                    fence: "true",
                    children: "["
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "δ"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "t"
                      }), _jsx(_components.mo, {
                        children: "−"
                      }), _jsx(_components.mn, {
                        children: "1"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "i"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  }), _jsx(_components.mo, {
                    children: "+"
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "A"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "i"
                      }), _jsx(_components.mi, {
                        children: "j"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    fence: "true",
                    children: "]"
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\psi_t(j)\n=\n\\arg\\max_i\n\\left[\n\\delta_{t-1}(i)+A_{ij}\n\\right]."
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0359em"
                },
                children: "ψ"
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
                          marginLeft: "-0.0359em",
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "1.4777em",
                verticalAlign: "-0.7277em"
              }
            }), _jsxs(_components.span, {
              className: "mop",
              children: ["ar", _jsx(_components.span, {
                style: {
                  marginRight: "0.0139em"
                },
                children: "g"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "0.4306em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-2.3723em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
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
                        top: "-3em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop",
                          children: "max"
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
                      height: "0.7277em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "minner",
              children: [_jsx(_components.span, {
                className: "mopen delimcenter",
                style: {
                  top: "0em"
                },
                children: "["
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  style: {
                    marginRight: "0.0379em"
                  },
                  children: "δ"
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
                            marginLeft: "-0.0379em",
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
              }), _jsx(_components.span, {
                className: "mopen",
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsx(_components.span, {
                className: "mbin",
                children: "+"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "A"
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
                className: "mclose delimcenter",
                style: {
                  top: "0em"
                },
                children: "]"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "After selecting the final label, move backward:"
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
                  children: [_jsxs(_components.mover, {
                    accent: "true",
                    children: [_jsx(_components.mi, {
                      children: "y"
                    }), _jsx(_components.mo, {
                      children: "^"
                    })]
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "t"
                    }), _jsx(_components.mo, {
                      children: "−"
                    }), _jsx(_components.mn, {
                      children: "1"
                    })]
                  })]
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "ψ"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsxs(_components.msub, {
                  children: [_jsxs(_components.mover, {
                    accent: "true",
                    children: [_jsx(_components.mi, {
                      children: "y"
                    }), _jsx(_components.mo, {
                      children: "^"
                    })]
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mspace, {
                  width: "2em"
                }), _jsx(_components.mi, {
                  children: "t"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mi, {
                  children: "T"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  children: "T"
                }), _jsx(_components.mo, {
                  children: "−"
                }), _jsx(_components.mn, {
                  children: "1"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mo, {
                  children: "…"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mn, {
                  children: "2."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\hat y_{t-1}=\\psi_t(\\hat y_t),\n\\qquad t=T,T-1,\\ldots,2."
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
                height: "0.9028em",
                verticalAlign: "-0.2083em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord accent",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.6944em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "mord mathnormal",
                          style: {
                            marginRight: "0.0359em"
                          },
                          children: "y"
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "accent-body",
                          style: {
                            left: "-0.1944em"
                          },
                          children: _jsx(_components.span, {
                            className: "mord",
                            children: "^"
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
                        height: "0.1944em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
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
                          marginLeft: "-0.0359em",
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0359em"
                },
                children: "ψ"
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
                          marginLeft: "-0.0359em",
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
              className: "mopen",
              children: "("
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord accent",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.6944em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "mord mathnormal",
                          style: {
                            marginRight: "0.0359em"
                          },
                          children: "y"
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "accent-body",
                          style: {
                            left: "-0.1944em"
                          },
                          children: _jsx(_components.span, {
                            className: "mord",
                            children: "^"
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
                        height: "0.1944em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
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
                          marginLeft: "-0.0359em",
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
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "2em"
              }
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "t"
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
                height: "0.8778em",
                verticalAlign: "-0.1944em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.1389em"
              },
              children: "T"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.1389em"
              },
              children: "T"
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
            }), _jsx(_components.span, {
              className: "mord",
              children: "2."
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["This is why taking ", _jsx(_components.code, {
        children: "argmax"
      }), " independently from each row of the completed score\ntable is wrong. A high-scoring state at time ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  children: "t"
                }), _jsx(_components.mo, {
                  children: "−"
                }), _jsx(_components.mn, {
                  children: "1"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "t-1"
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
                height: "0.6984em",
                verticalAlign: "-0.0833em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "t"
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
              children: "1"
            })]
          })]
        })]
      }), " may not be the predecessor of\nthe selected state at time ", _jsxs(_components.span, {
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
      }), ". The backpointer records the compatible choice."]
    }), "\n", _jsx(Algorithm, {
      title: "Exact MAP decoding in a first-order linear chain",
      children: _jsxs(_components.figure, {
        "data-rehype-pretty-code-figure": "",
        children: [_jsx(_components.figcaption, {
          "data-rehype-pretty-code-title": "",
          "data-language": "text",
          "data-theme": "github-dark-dimmed",
          children: "Viterbi decoding — pseudocode"
        }), _jsx(_components.pre, {
          tabIndex: "0",
          "data-language": "text",
          "data-theme": "github-dark-dimmed",
          children: _jsxs(_components.code, {
            "data-line-numbers": "",
            "data-language": "text",
            "data-theme": "github-dark-dimmed",
            style: {
              display: "grid"
            },
            "data-line-numbers-max-digits": "2",
            children: [_jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "score[j] ← start[j] + emission[1, j] for every label j"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: " "
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "for t ← 2 … T:"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "    candidate[i, j] ← score[i] + transition[i, j]"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "    backpointer[t, j] ← argmax_i candidate[i, j]"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "    score[j] ← max_i candidate[i, j] + emission[t, j]"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: " "
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "last ← argmax_j (score[j] + stop[j])"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "path[T] ← last"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: " "
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "for t ← T … 2:"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "    path[t - 1] ← backpointer[t, path[t]]"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: " "
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "return path and its score"
              })
            })]
          })
        })]
      })
    }), "\n", _jsx(_components.h2, {
      id: "complexity-analysis",
      children: "Complexity analysis"
    }), "\n", _jsxs(_components.p, {
      children: ["At each of ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  children: "T"
                }), _jsx(_components.mo, {
                  children: "−"
                }), _jsx(_components.mn, {
                  children: "1"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "T-1"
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
                height: "0.7667em",
                verticalAlign: "-0.0833em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.1389em"
              },
              children: "T"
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
              children: "1"
            })]
          })]
        })]
      }), " recurrent steps, every one of ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "K"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "K"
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
                marginRight: "0.0715em"
              },
              children: "K"
            })]
          })
        })]
      }), " destination labels compares\nall ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "K"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "K"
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
                marginRight: "0.0715em"
              },
              children: "K"
            })]
          })
        })]
      }), " source labels. Time complexity is therefore ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  children: "O"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "T"
                }), _jsxs(_components.msup, {
                  children: [_jsx(_components.mi, {
                    children: "K"
                  }), _jsx(_components.mn, {
                    children: "2"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "O(TK^2)"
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
                height: "1.0641em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0278em"
              },
              children: "O"
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.1389em"
              },
              children: "T"
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0715em"
                },
                children: "K"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsx(_components.span, {
                  className: "vlist-t",
                  children: _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.8141em"
                      },
                      children: _jsxs(_components.span, {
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
                            children: "2"
                          })
                        })]
                      })
                    })
                  })
                })
              })]
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            })]
          })
        })]
      }), ". The full\nbackpointer table stores one integer per position and label, so reconstruction takes\n", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  children: "O"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "T"
                }), _jsx(_components.mi, {
                  children: "K"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "O(TK)"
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
              style: {
                marginRight: "0.0278em"
              },
              children: "O"
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.1389em"
              },
              children: "T"
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0715em"
              },
              children: "K"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            })]
          })
        })]
      }), " memory. The score calculation itself needs only the previous and current\nrows, or ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  children: "O"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "K"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "O(K)"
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
              style: {
                marginRight: "0.0278em"
              },
              children: "O"
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0715em"
              },
              children: "K"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            })]
          })
        })]
      }), " memory."]
    }), "\n", _jsx(Metric, {
      label: "Time",
      value: "O(TK²)",
      note: "Dense transition matrix"
    }), "\n", _jsx(Metric, {
      label: "Backpointers",
      value: "O(TK)",
      note: "Required for path recovery"
    }), "\n", _jsx(Metric, {
      label: "Rolling scores",
      value: "O(K)",
      note: "Two score vectors suffice"
    }), "\n", _jsx(_components.p, {
      children: "This is exact, not a beam-search approximation. Constraints can also make it\ncheaper in practice: invalid BIO transitions may receive negative infinity, and a\nsparse transition graph can avoid evaluating forbidden edges."
    }), "\n", _jsxs(_components.p, {
      children: ["For batched neural inference, emissions usually have shape\n", _jsx(_components.code, {
        children: "[batch, time, labels]"
      }), ". A broadcasted addition forms scores of shape\n", _jsx(_components.code, {
        children: "[batch, previous_label, current_label]"
      }), " at each time step. Masks must prevent\npadded positions from overwriting the last valid state for shorter sequences."]
    }), "\n", _jsx(_components.h2, {
      id: "python-implementation",
      children: "Python implementation"
    }), "\n", _jsxs(_components.p, {
      children: ["The NumPy implementation below chooses the transition convention used throughout\nthis article: ", _jsx(_components.code, {
        children: "transitions[i, j]"
      }), " scores a move from previous label ", _jsx(_components.code, {
        children: "i"
      }), " to current\nlabel ", _jsx(_components.code, {
        children: "j"
      }), "."]
    }), "\n", _jsx(CodeGroup, {
      label: "Reference implementation",
      children: _jsxs(_components.figure, {
        "data-rehype-pretty-code-figure": "",
        children: [_jsx(_components.figcaption, {
          "data-rehype-pretty-code-title": "",
          "data-language": "python",
          "data-theme": "github-dark-dimmed",
          children: "viterbi.py"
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
                  color: "#6CB6FF"
                },
                children: " __future__"
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: " import"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " annotations"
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
                children: "import"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " numpy "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "as"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " np"
              })]
            }), "\n", _jsxs(_components.span, {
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
                children: " numpy.typing "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "import"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " NDArray"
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
                children: " viterbi_decode"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "("
              })]
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    emissions: NDArray[np.floating],"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    transitions: NDArray[np.floating],"
              })
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    start: NDArray[np.floating] "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "|"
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
                children: "    stop: NDArray[np.floating] "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "|"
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
                children: ") -> tuple[list["
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: "int"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "], "
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: "float"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "]:"
              })]
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                style: {
                  color: "#96D0FF"
                },
                children: "    \"\"\"Return the highest-scoring label path and its unnormalized score.\"\"\""
              })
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
                children: " emissions.ndim "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "!="
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " 2"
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
                  color: "#F47067"
                },
                children: "        raise"
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " ValueError"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "("
              }), _jsx(_components.span, {
                style: {
                  color: "#96D0FF"
                },
                children: "\"emissions must have shape [time, labels]\""
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: ")"
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    time_steps, labels "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " emissions.shape"
              })]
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
                children: " time_steps "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "=="
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " 0"
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: " or"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " labels "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "=="
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " 0"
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
                  color: "#F47067"
                },
                children: "        raise"
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " ValueError"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "("
              }), _jsx(_components.span, {
                style: {
                  color: "#96D0FF"
                },
                children: "\"emissions must describe a non-empty sequence\""
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: ")"
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "    if"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " transitions.shape "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "!="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " (labels, labels):"
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "        raise"
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " ValueError"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "("
              }), _jsx(_components.span, {
                style: {
                  color: "#96D0FF"
                },
                children: "\"transitions must have shape [labels, labels]\""
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: ")"
              })]
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: " "
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    start_scores "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " ("
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "        np.zeros(labels, "
              }), _jsx(_components.span, {
                style: {
                  color: "#F69D50"
                },
                children: "dtype"
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "emissions.dtype) "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "if"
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
                  color: "#F47067"
                },
                children: " else"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " np.asarray(start)"
              })]
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    )"
              })
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    stop_scores "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " ("
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "        np.zeros(labels, "
              }), _jsx(_components.span, {
                style: {
                  color: "#F69D50"
                },
                children: "dtype"
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "emissions.dtype) "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "if"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " stop "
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
                  color: "#F47067"
                },
                children: " else"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " np.asarray(stop)"
              })]
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    )"
              })
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "    if"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " start_scores.shape "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "!="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " (labels,) "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "or"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " stop_scores.shape "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "!="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " (labels,):"
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "        raise"
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " ValueError"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "("
              }), _jsx(_components.span, {
                style: {
                  color: "#96D0FF"
                },
                children: "\"start and stop must each have shape [labels]\""
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: ")"
              })]
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: " "
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              "data-highlighted-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    scores "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " start_scores "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "+"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " emissions["
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: "0"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "]"
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    backpointers "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " np.full((time_steps, labels), "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "-"
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: "1"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: ", "
              }), _jsx(_components.span, {
                style: {
                  color: "#F69D50"
                },
                children: "dtype"
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "np.int64)"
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
                children: "    for"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " t "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "in"
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " range"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "("
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: "1"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: ", time_steps):"
              })]
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                style: {
                  color: "#768390"
                },
                children: "        # candidate[i, j] extends previous label i with current label j."
              })
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "        candidate "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " scores[:, "
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: "None"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "] "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "+"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " transitions"
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "        backpointers[t] "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " np.argmax(candidate, "
              }), _jsx(_components.span, {
                style: {
                  color: "#F69D50"
                },
                children: "axis"
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: "0"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: ")"
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "        scores "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " np.max(candidate, "
              }), _jsx(_components.span, {
                style: {
                  color: "#F69D50"
                },
                children: "axis"
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: "0"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: ") "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "+"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " emissions[t]"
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
                children: "    terminal_scores "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " scores "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "+"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " stop_scores"
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    last "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " int"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "(np.argmax(terminal_scores))"
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    best_score "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " float"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "(terminal_scores[last])"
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
                children: "    path "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: " [last]"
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
                children: " t "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "in"
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " range"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "(time_steps "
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
                children: ", "
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: "0"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: ", "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "-"
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: "1"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "):"
              })]
            }), "\n", _jsxs(_components.span, {
              "data-line": "",
              children: [_jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "        last "
              }), _jsx(_components.span, {
                style: {
                  color: "#F47067"
                },
                children: "="
              }), _jsx(_components.span, {
                style: {
                  color: "#6CB6FF"
                },
                children: " int"
              }), _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "(backpointers[t, last])"
              })]
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "        path.append(last)"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                style: {
                  color: "#ADBAC7"
                },
                children: "    path.reverse()"
              })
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
                children: " path, best_score"
              })]
            })]
          })
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "The update is deliberately split into a transition maximum and an emission\naddition. A fused expression is shorter, but this form exposes the two axes at which\nmost implementation errors occur."
    }), "\n", _jsxs(_components.p, {
      children: ["For a differentiable PyTorch CRF, decoding is normally run outside gradient\ntracking. Training uses the gold path score and the log partition function, not the\nViterbi score. Replacing ", _jsx(_components.code, {
        children: "logsumexp"
      }), " with ", _jsx(_components.code, {
        children: "max"
      }), " during negative log-likelihood\ntraining changes the objective."]
    }), "\n", _jsx(_components.h2, {
      id: "a-small-worked-example",
      children: "A small worked example"
    }), "\n", _jsxs(_components.p, {
      children: ["Consider two tokens, “time flies”, and two labels: noun ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "N"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "N"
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
                marginRight: "0.109em"
              },
              children: "N"
            })]
          })
        })]
      }), " and verb ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "V"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "V"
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
                marginRight: "0.2222em"
              },
              children: "V"
            })]
          })
        })]
      }), ".\nUse zero start and stop scores. Let rows be time positions and columns be labels:"]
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
                  children: "S"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.mrow, {
                  children: [_jsx(_components.mo, {
                    fence: "true",
                    children: "["
                  }), _jsxs(_components.mtable, {
                    rowspacing: "0.16em",
                    columnalign: "center center",
                    columnspacing: "1em",
                    children: [_jsxs(_components.mtr, {
                      children: [_jsx(_components.mtd, {
                        children: _jsx(_components.mstyle, {
                          scriptlevel: "0",
                          displaystyle: "false",
                          children: _jsx(_components.mn, {
                            children: "2.2"
                          })
                        })
                      }), _jsx(_components.mtd, {
                        children: _jsx(_components.mstyle, {
                          scriptlevel: "0",
                          displaystyle: "false",
                          children: _jsx(_components.mn, {
                            children: "0.3"
                          })
                        })
                      })]
                    }), _jsxs(_components.mtr, {
                      children: [_jsx(_components.mtd, {
                        children: _jsx(_components.mstyle, {
                          scriptlevel: "0",
                          displaystyle: "false",
                          children: _jsx(_components.mn, {
                            children: "0.4"
                          })
                        })
                      }), _jsx(_components.mtd, {
                        children: _jsx(_components.mstyle, {
                          scriptlevel: "0",
                          displaystyle: "false",
                          children: _jsx(_components.mn, {
                            children: "1.9"
                          })
                        })
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    fence: "true",
                    children: "]"
                  })]
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mspace, {
                  width: "2em"
                }), _jsx(_components.mi, {
                  children: "A"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.mrow, {
                  children: [_jsx(_components.mo, {
                    fence: "true",
                    children: "["
                  }), _jsxs(_components.mtable, {
                    rowspacing: "0.16em",
                    columnalign: "center center",
                    columnspacing: "1em",
                    children: [_jsxs(_components.mtr, {
                      children: [_jsx(_components.mtd, {
                        children: _jsx(_components.mstyle, {
                          scriptlevel: "0",
                          displaystyle: "false",
                          children: _jsx(_components.mn, {
                            children: "0.5"
                          })
                        })
                      }), _jsx(_components.mtd, {
                        children: _jsx(_components.mstyle, {
                          scriptlevel: "0",
                          displaystyle: "false",
                          children: _jsxs(_components.mrow, {
                            children: [_jsx(_components.mo, {
                              children: "−"
                            }), _jsx(_components.mn, {
                              children: "0.2"
                            })]
                          })
                        })
                      })]
                    }), _jsxs(_components.mtr, {
                      children: [_jsx(_components.mtd, {
                        children: _jsx(_components.mstyle, {
                          scriptlevel: "0",
                          displaystyle: "false",
                          children: _jsxs(_components.mrow, {
                            children: [_jsx(_components.mo, {
                              children: "−"
                            }), _jsx(_components.mn, {
                              children: "0.1"
                            })]
                          })
                        })
                      }), _jsx(_components.mtd, {
                        children: _jsx(_components.mstyle, {
                          scriptlevel: "0",
                          displaystyle: "false",
                          children: _jsx(_components.mn, {
                            children: "0.3"
                          })
                        })
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    fence: "true",
                    children: "]"
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "S=\n\\begin{bmatrix}\n2.2 & 0.3 \\\\\n0.4 & 1.9\n\\end{bmatrix},\n\\qquad\nA=\n\\begin{bmatrix}\n0.5 & -0.2 \\\\\n-0.1 & 0.3\n\\end{bmatrix}."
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
                height: "0.6833em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0576em"
              },
              children: "S"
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
                height: "2.4em",
                verticalAlign: "-0.95em"
              }
            }), _jsxs(_components.span, {
              className: "minner",
              children: [_jsx(_components.span, {
                className: "mopen delimcenter",
                style: {
                  top: "0em"
                },
                children: _jsx(_components.span, {
                  className: "delimsizing size3",
                  children: "["
                })
              }), _jsx(_components.span, {
                className: "mord",
                children: _jsxs(_components.span, {
                  className: "mtable",
                  children: [_jsx(_components.span, {
                    className: "col-align-c",
                    children: _jsxs(_components.span, {
                      className: "vlist-t vlist-t2",
                      children: [_jsxs(_components.span, {
                        className: "vlist-r",
                        children: [_jsxs(_components.span, {
                          className: "vlist",
                          style: {
                            height: "1.45em"
                          },
                          children: [_jsxs(_components.span, {
                            style: {
                              top: "-3.61em"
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
                                children: "2.2"
                              })
                            })]
                          }), _jsxs(_components.span, {
                            style: {
                              top: "-2.41em"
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
                                children: "0.4"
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
                            height: "0.95em"
                          },
                          children: _jsx(_components.span, {})
                        })
                      })]
                    })
                  }), _jsx(_components.span, {
                    className: "arraycolsep",
                    style: {
                      width: "0.5em"
                    }
                  }), _jsx(_components.span, {
                    className: "arraycolsep",
                    style: {
                      width: "0.5em"
                    }
                  }), _jsx(_components.span, {
                    className: "col-align-c",
                    children: _jsxs(_components.span, {
                      className: "vlist-t vlist-t2",
                      children: [_jsxs(_components.span, {
                        className: "vlist-r",
                        children: [_jsxs(_components.span, {
                          className: "vlist",
                          style: {
                            height: "1.45em"
                          },
                          children: [_jsxs(_components.span, {
                            style: {
                              top: "-3.61em"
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
                                children: "0.3"
                              })
                            })]
                          }), _jsxs(_components.span, {
                            style: {
                              top: "-2.41em"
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
                                children: "1.9"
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
                            height: "0.95em"
                          },
                          children: _jsx(_components.span, {})
                        })
                      })]
                    })
                  })]
                })
              }), _jsx(_components.span, {
                className: "mclose delimcenter",
                style: {
                  top: "0em"
                },
                children: _jsx(_components.span, {
                  className: "delimsizing size3",
                  children: "]"
                })
              })]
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
                marginRight: "2em"
              }
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "A"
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
                height: "2.4em",
                verticalAlign: "-0.95em"
              }
            }), _jsxs(_components.span, {
              className: "minner",
              children: [_jsx(_components.span, {
                className: "mopen delimcenter",
                style: {
                  top: "0em"
                },
                children: _jsx(_components.span, {
                  className: "delimsizing size3",
                  children: "["
                })
              }), _jsx(_components.span, {
                className: "mord",
                children: _jsxs(_components.span, {
                  className: "mtable",
                  children: [_jsx(_components.span, {
                    className: "col-align-c",
                    children: _jsxs(_components.span, {
                      className: "vlist-t vlist-t2",
                      children: [_jsxs(_components.span, {
                        className: "vlist-r",
                        children: [_jsxs(_components.span, {
                          className: "vlist",
                          style: {
                            height: "1.45em"
                          },
                          children: [_jsxs(_components.span, {
                            style: {
                              top: "-3.61em"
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
                                children: "0.5"
                              })
                            })]
                          }), _jsxs(_components.span, {
                            style: {
                              top: "-2.41em"
                            },
                            children: [_jsx(_components.span, {
                              className: "pstrut",
                              style: {
                                height: "3em"
                              }
                            }), _jsxs(_components.span, {
                              className: "mord",
                              children: [_jsx(_components.span, {
                                className: "mord",
                                children: "−"
                              }), _jsx(_components.span, {
                                className: "mord",
                                children: "0.1"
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
                            height: "0.95em"
                          },
                          children: _jsx(_components.span, {})
                        })
                      })]
                    })
                  }), _jsx(_components.span, {
                    className: "arraycolsep",
                    style: {
                      width: "0.5em"
                    }
                  }), _jsx(_components.span, {
                    className: "arraycolsep",
                    style: {
                      width: "0.5em"
                    }
                  }), _jsx(_components.span, {
                    className: "col-align-c",
                    children: _jsxs(_components.span, {
                      className: "vlist-t vlist-t2",
                      children: [_jsxs(_components.span, {
                        className: "vlist-r",
                        children: [_jsxs(_components.span, {
                          className: "vlist",
                          style: {
                            height: "1.45em"
                          },
                          children: [_jsxs(_components.span, {
                            style: {
                              top: "-3.61em"
                            },
                            children: [_jsx(_components.span, {
                              className: "pstrut",
                              style: {
                                height: "3em"
                              }
                            }), _jsxs(_components.span, {
                              className: "mord",
                              children: [_jsx(_components.span, {
                                className: "mord",
                                children: "−"
                              }), _jsx(_components.span, {
                                className: "mord",
                                children: "0.2"
                              })]
                            })]
                          }), _jsxs(_components.span, {
                            style: {
                              top: "-2.41em"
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
                                children: "0.3"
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
                            height: "0.95em"
                          },
                          children: _jsx(_components.span, {})
                        })
                      })]
                    })
                  })]
                })
              }), _jsx(_components.span, {
                className: "mclose delimcenter",
                style: {
                  top: "0em"
                },
                children: _jsx(_components.span, {
                  className: "delimsizing size3",
                  children: "]"
                })
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "At the first token:"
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
                    children: "δ"
                  }), _jsx(_components.mn, {
                    children: "1"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "N"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mn, {
                  children: "2.2"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mspace, {
                  width: "2em"
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "δ"
                  }), _jsx(_components.mn, {
                    children: "1"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "V"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mn, {
                  children: "0.3."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\delta_1(N)=2.2,\\qquad \\delta_1(V)=0.3."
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0379em"
                },
                children: "δ"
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
                          marginLeft: "-0.0379em",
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
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.109em"
              },
              children: "N"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "2.2"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "2em"
              }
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
                  marginRight: "0.0379em"
                },
                children: "δ"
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
                          marginLeft: "-0.0379em",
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
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.2222em"
              },
              children: "V"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "0.6444em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "0.3."
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["At the second token, the best paths ending in ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "N"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "N"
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
                marginRight: "0.109em"
              },
              children: "N"
            })]
          })
        })]
      }), " and ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "V"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "V"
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
                marginRight: "0.2222em"
              },
              children: "V"
            })]
          })
        })]
      }), " are"]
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
              children: [_jsxs(_components.mtable, {
                rowspacing: "0.25em",
                columnalign: "right left",
                columnspacing: "0em",
                children: [_jsxs(_components.mtr, {
                  children: [_jsx(_components.mtd, {
                    children: _jsx(_components.mstyle, {
                      scriptlevel: "0",
                      displaystyle: "true",
                      children: _jsxs(_components.mrow, {
                        children: [_jsxs(_components.msub, {
                          children: [_jsx(_components.mi, {
                            children: "δ"
                          }), _jsx(_components.mn, {
                            children: "2"
                          })]
                        }), _jsx(_components.mo, {
                          stretchy: "false",
                          children: "("
                        }), _jsx(_components.mi, {
                          children: "N"
                        }), _jsx(_components.mo, {
                          stretchy: "false",
                          children: ")"
                        })]
                      })
                    })
                  }), _jsx(_components.mtd, {
                    children: _jsx(_components.mstyle, {
                      scriptlevel: "0",
                      displaystyle: "true",
                      children: _jsxs(_components.mrow, {
                        children: [_jsx(_components.mrow, {}), _jsx(_components.mo, {
                          children: "="
                        }), _jsx(_components.mi, {
                          children: "max"
                        }), _jsx(_components.mo, {
                          children: "⁡"
                        }), _jsx(_components.mo, {
                          stretchy: "false",
                          children: "("
                        }), _jsx(_components.mn, {
                          children: "2.2"
                        }), _jsx(_components.mo, {
                          children: "+"
                        }), _jsx(_components.mn, {
                          children: "0.5"
                        }), _jsx(_components.mo, {
                          separator: "true",
                          children: ","
                        }), _jsx(_components.mtext, {
                          children: "  "
                        }), _jsx(_components.mn, {
                          children: "0.3"
                        }), _jsx(_components.mo, {
                          children: "−"
                        }), _jsx(_components.mn, {
                          children: "0.1"
                        }), _jsx(_components.mo, {
                          stretchy: "false",
                          children: ")"
                        }), _jsx(_components.mo, {
                          children: "+"
                        }), _jsx(_components.mn, {
                          children: "0.4"
                        }), _jsx(_components.mo, {
                          children: "="
                        }), _jsx(_components.mn, {
                          children: "3.1"
                        }), _jsx(_components.mo, {
                          separator: "true",
                          children: ","
                        })]
                      })
                    })
                  })]
                }), _jsxs(_components.mtr, {
                  children: [_jsx(_components.mtd, {
                    children: _jsx(_components.mstyle, {
                      scriptlevel: "0",
                      displaystyle: "true",
                      children: _jsxs(_components.mrow, {
                        children: [_jsxs(_components.msub, {
                          children: [_jsx(_components.mi, {
                            children: "δ"
                          }), _jsx(_components.mn, {
                            children: "2"
                          })]
                        }), _jsx(_components.mo, {
                          stretchy: "false",
                          children: "("
                        }), _jsx(_components.mi, {
                          children: "V"
                        }), _jsx(_components.mo, {
                          stretchy: "false",
                          children: ")"
                        })]
                      })
                    })
                  }), _jsx(_components.mtd, {
                    children: _jsx(_components.mstyle, {
                      scriptlevel: "0",
                      displaystyle: "true",
                      children: _jsxs(_components.mrow, {
                        children: [_jsx(_components.mrow, {}), _jsx(_components.mo, {
                          children: "="
                        }), _jsx(_components.mi, {
                          children: "max"
                        }), _jsx(_components.mo, {
                          children: "⁡"
                        }), _jsx(_components.mo, {
                          stretchy: "false",
                          children: "("
                        }), _jsx(_components.mn, {
                          children: "2.2"
                        }), _jsx(_components.mo, {
                          children: "−"
                        }), _jsx(_components.mn, {
                          children: "0.2"
                        }), _jsx(_components.mo, {
                          separator: "true",
                          children: ","
                        }), _jsx(_components.mtext, {
                          children: "  "
                        }), _jsx(_components.mn, {
                          children: "0.3"
                        }), _jsx(_components.mo, {
                          children: "+"
                        }), _jsx(_components.mn, {
                          children: "0.3"
                        }), _jsx(_components.mo, {
                          stretchy: "false",
                          children: ")"
                        }), _jsx(_components.mo, {
                          children: "+"
                        }), _jsx(_components.mn, {
                          children: "1.9"
                        }), _jsx(_components.mo, {
                          children: "="
                        }), _jsx(_components.mn, {
                          children: "3.9."
                        })]
                      })
                    })
                  })]
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\begin{aligned}\n\\delta_2(N)\n&=\n\\max(2.2+0.5,\\;0.3-0.1)+0.4\n=3.1,\\\\\n\\delta_2(V)\n&=\n\\max(2.2-0.2,\\;0.3+0.3)+1.9\n=3.9.\n\\end{aligned}"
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
                height: "2.7em",
                verticalAlign: "-1.1em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: _jsxs(_components.span, {
                className: "mtable",
                children: [_jsx(_components.span, {
                  className: "col-align-r",
                  children: _jsxs(_components.span, {
                    className: "vlist-t vlist-t2",
                    children: [_jsxs(_components.span, {
                      className: "vlist-r",
                      children: [_jsxs(_components.span, {
                        className: "vlist",
                        style: {
                          height: "1.6em"
                        },
                        children: [_jsxs(_components.span, {
                          style: {
                            top: "-3.76em"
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
                                style: {
                                  marginRight: "0.0379em"
                                },
                                children: "δ"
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
                                          marginLeft: "-0.0379em",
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
                              children: "("
                            }), _jsx(_components.span, {
                              className: "mord mathnormal",
                              style: {
                                marginRight: "0.109em"
                              },
                              children: "N"
                            }), _jsx(_components.span, {
                              className: "mclose",
                              children: ")"
                            })]
                          })]
                        }), _jsxs(_components.span, {
                          style: {
                            top: "-2.26em"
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
                                style: {
                                  marginRight: "0.0379em"
                                },
                                children: "δ"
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
                                          marginLeft: "-0.0379em",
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
                              children: "("
                            }), _jsx(_components.span, {
                              className: "mord mathnormal",
                              style: {
                                marginRight: "0.2222em"
                              },
                              children: "V"
                            }), _jsx(_components.span, {
                              className: "mclose",
                              children: ")"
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
                          height: "1.1em"
                        },
                        children: _jsx(_components.span, {})
                      })
                    })]
                  })
                }), _jsx(_components.span, {
                  className: "col-align-l",
                  children: _jsxs(_components.span, {
                    className: "vlist-t vlist-t2",
                    children: [_jsxs(_components.span, {
                      className: "vlist-r",
                      children: [_jsxs(_components.span, {
                        className: "vlist",
                        style: {
                          height: "1.6em"
                        },
                        children: [_jsxs(_components.span, {
                          style: {
                            top: "-3.76em"
                          },
                          children: [_jsx(_components.span, {
                            className: "pstrut",
                            style: {
                              height: "3em"
                            }
                          }), _jsxs(_components.span, {
                            className: "mord",
                            children: [_jsx(_components.span, {
                              className: "mord"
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
                            }), _jsx(_components.span, {
                              className: "mop",
                              children: "max"
                            }), _jsx(_components.span, {
                              className: "mopen",
                              children: "("
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "2.2"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mbin",
                              children: "+"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "0.5"
                            }), _jsx(_components.span, {
                              className: "mpunct",
                              children: ","
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2778em"
                              }
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.1667em"
                              }
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "0.3"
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
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "0.1"
                            }), _jsx(_components.span, {
                              className: "mclose",
                              children: ")"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mbin",
                              children: "+"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "0.4"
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
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "3.1"
                            }), _jsx(_components.span, {
                              className: "mpunct",
                              children: ","
                            })]
                          })]
                        }), _jsxs(_components.span, {
                          style: {
                            top: "-2.26em"
                          },
                          children: [_jsx(_components.span, {
                            className: "pstrut",
                            style: {
                              height: "3em"
                            }
                          }), _jsxs(_components.span, {
                            className: "mord",
                            children: [_jsx(_components.span, {
                              className: "mord"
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
                            }), _jsx(_components.span, {
                              className: "mop",
                              children: "max"
                            }), _jsx(_components.span, {
                              className: "mopen",
                              children: "("
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "2.2"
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
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "0.2"
                            }), _jsx(_components.span, {
                              className: "mpunct",
                              children: ","
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2778em"
                              }
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.1667em"
                              }
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "0.3"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mbin",
                              children: "+"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "0.3"
                            }), _jsx(_components.span, {
                              className: "mclose",
                              children: ")"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mbin",
                              children: "+"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "1.9"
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
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "3.9."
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
                          height: "1.1em"
                        },
                        children: _jsx(_components.span, {})
                      })
                    })]
                  })
                })]
              })
            })]
          })
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["Both maxima come from previous label ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "N"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "N"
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
                marginRight: "0.109em"
              },
              children: "N"
            })]
          })
        })]
      }), ", so\n", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "ψ"
                  }), _jsx(_components.mn, {
                    children: "2"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "N"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mi, {
                  children: "N"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\psi_2(N)=N"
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0359em"
                },
                children: "ψ"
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
                          marginLeft: "-0.0359em",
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
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.109em"
              },
              children: "N"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "0.6833em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.109em"
              },
              children: "N"
            })]
          })]
        })]
      }), " and ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "ψ"
                  }), _jsx(_components.mn, {
                    children: "2"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "V"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mi, {
                  children: "N"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\psi_2(V)=N"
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0359em"
                },
                children: "ψ"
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
                          marginLeft: "-0.0359em",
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
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.2222em"
              },
              children: "V"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "0.6833em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.109em"
              },
              children: "N"
            })]
          })]
        })]
      }), ". The best final label is ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "V"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "V"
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
                marginRight: "0.2222em"
              },
              children: "V"
            })]
          })
        })]
      }), "; following its\nbackpointer gives the path ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "N"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  children: "V"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "(N,V)"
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.109em"
              },
              children: "N"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.2222em"
              },
              children: "V"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            })]
          })
        })]
      }), " with score 3.9."]
    }), "\n", _jsxs(_components.table, {
      children: [_jsx(_components.thead, {
        children: _jsxs(_components.tr, {
          children: [_jsxs(_components.th, {
            children: ["Destination at ", _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "t"
                      }), _jsx(_components.mo, {
                        children: "="
                      }), _jsx(_components.mn, {
                        children: "2"
                      })]
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "t=2"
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
                      height: "0.6151em"
                    }
                  }), _jsx(_components.span, {
                    className: "mord mathnormal",
                    children: "t"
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
                      height: "0.6444em"
                    }
                  }), _jsx(_components.span, {
                    className: "mord",
                    children: "2"
                  })]
                })]
              })]
            })]
          }), _jsxs(_components.th, {
            style: {
              textAlign: "right"
            },
            children: ["From ", _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsx(_components.mi, {
                        children: "N"
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "N"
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
                      marginRight: "0.109em"
                    },
                    children: "N"
                  })]
                })
              })]
            })]
          }), _jsxs(_components.th, {
            style: {
              textAlign: "right"
            },
            children: ["From ", _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsx(_components.mi, {
                        children: "V"
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "V"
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
                      marginRight: "0.2222em"
                    },
                    children: "V"
                  })]
                })
              })]
            })]
          }), _jsx(_components.th, {
            children: "Winner"
          }), _jsx(_components.th, {
            style: {
              textAlign: "right"
            },
            children: "Final score"
          })]
        })
      }), _jsxs(_components.tbody, {
        children: [_jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsx(_components.mi, {
                        children: "N"
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "N"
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
                      marginRight: "0.109em"
                    },
                    children: "N"
                  })]
                })
              })]
            })
          }), _jsx(_components.td, {
            style: {
              textAlign: "right"
            },
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsxs(_components.mrow, {
                      children: [_jsx(_components.mn, {
                        children: "2.2"
                      }), _jsx(_components.mo, {
                        children: "+"
                      }), _jsx(_components.mn, {
                        children: "0.5"
                      })]
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "2.2+0.5"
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
                      height: "0.7278em",
                      verticalAlign: "-0.0833em"
                    }
                  }), _jsx(_components.span, {
                    className: "mord",
                    children: "2.2"
                  }), _jsx(_components.span, {
                    className: "mspace",
                    style: {
                      marginRight: "0.2222em"
                    }
                  }), _jsx(_components.span, {
                    className: "mbin",
                    children: "+"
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
                    children: "0.5"
                  })]
                })]
              })]
            })
          }), _jsx(_components.td, {
            style: {
              textAlign: "right"
            },
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsxs(_components.mrow, {
                      children: [_jsx(_components.mn, {
                        children: "0.3"
                      }), _jsx(_components.mo, {
                        children: "−"
                      }), _jsx(_components.mn, {
                        children: "0.1"
                      })]
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "0.3-0.1"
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
                      height: "0.7278em",
                      verticalAlign: "-0.0833em"
                    }
                  }), _jsx(_components.span, {
                    className: "mord",
                    children: "0.3"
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
                    children: "0.1"
                  })]
                })]
              })]
            })
          }), _jsx(_components.td, {
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsx(_components.mi, {
                        children: "N"
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "N"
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
                      marginRight: "0.109em"
                    },
                    children: "N"
                  })]
                })
              })]
            })
          }), _jsx(_components.td, {
            style: {
              textAlign: "right"
            },
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsx(_components.mn, {
                        children: "3.1"
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "3.1"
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
                      height: "0.6444em"
                    }
                  }), _jsx(_components.span, {
                    className: "mord",
                    children: "3.1"
                  })]
                })
              })]
            })
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsx(_components.mi, {
                        children: "V"
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "V"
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
                      marginRight: "0.2222em"
                    },
                    children: "V"
                  })]
                })
              })]
            })
          }), _jsx(_components.td, {
            style: {
              textAlign: "right"
            },
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsxs(_components.mrow, {
                      children: [_jsx(_components.mn, {
                        children: "2.2"
                      }), _jsx(_components.mo, {
                        children: "−"
                      }), _jsx(_components.mn, {
                        children: "0.2"
                      })]
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "2.2-0.2"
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
                      height: "0.7278em",
                      verticalAlign: "-0.0833em"
                    }
                  }), _jsx(_components.span, {
                    className: "mord",
                    children: "2.2"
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
                    children: "0.2"
                  })]
                })]
              })]
            })
          }), _jsx(_components.td, {
            style: {
              textAlign: "right"
            },
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsxs(_components.mrow, {
                      children: [_jsx(_components.mn, {
                        children: "0.3"
                      }), _jsx(_components.mo, {
                        children: "+"
                      }), _jsx(_components.mn, {
                        children: "0.3"
                      })]
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "0.3+0.3"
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
                      height: "0.7278em",
                      verticalAlign: "-0.0833em"
                    }
                  }), _jsx(_components.span, {
                    className: "mord",
                    children: "0.3"
                  }), _jsx(_components.span, {
                    className: "mspace",
                    style: {
                      marginRight: "0.2222em"
                    }
                  }), _jsx(_components.span, {
                    className: "mbin",
                    children: "+"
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
                    children: "0.3"
                  })]
                })]
              })]
            })
          }), _jsx(_components.td, {
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsx(_components.mi, {
                        children: "N"
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "N"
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
                      marginRight: "0.109em"
                    },
                    children: "N"
                  })]
                })
              })]
            })
          }), _jsx(_components.td, {
            style: {
              textAlign: "right"
            },
            children: _jsxs(_components.span, {
              className: "katex",
              children: [_jsx(_components.span, {
                className: "katex-mathml",
                children: _jsx(_components.math, {
                  xmlns: "http://www.w3.org/1998/Math/MathML",
                  children: _jsxs(_components.semantics, {
                    children: [_jsx(_components.mrow, {
                      children: _jsx(_components.mn, {
                        children: "3.9"
                      })
                    }), _jsx(_components.annotation, {
                      encoding: "application/x-tex",
                      children: "3.9"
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
                      height: "0.6444em"
                    }
                  }), _jsx(_components.span, {
                    className: "mord",
                    children: "3.9"
                  })]
                })
              })]
            })
          })]
        })]
      })]
    }), "\n", _jsxs(_components.p, {
      children: ["Notice that the locally strongest second-token emission is already ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "V"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "V"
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
                marginRight: "0.2222em"
              },
              children: "V"
            })]
          })
        })]
      }), ", but the\ndecoder still needs the transition calculation to identify its predecessor and\nevaluate the sequence consistently."]
    }), "\n", _jsx(_components.h2, {
      id: "common-implementation-mistakes",
      children: "Common implementation mistakes"
    }), "\n", _jsx(_components.h3, {
      id: "reversing-the-transition-axes",
      children: "Reversing the transition axes"
    }), "\n", _jsxs(_components.p, {
      children: ["Some libraries define ", _jsx(_components.code, {
        children: "transitions[current, previous]"
      }), "; others use\n", _jsx(_components.code, {
        children: "transitions[previous, current]"
      }), ". Both are valid. Mixing the convention between\ntraining, gold-sequence scoring, and decoding is not. Write the candidate tensor\nshape beside the broadcasting expression and test it with an asymmetric matrix."]
    }), "\n", _jsx(_components.h3, {
      id: "applying-the-emission-on-the-wrong-axis",
      children: "Applying the emission on the wrong axis"
    }), "\n", _jsxs(_components.p, {
      children: ["The current emission ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "s"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "s_t(j)"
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
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "s"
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            })]
          })
        })]
      }), " is added after maximizing over predecessor ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "i"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "i"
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
                height: "0.6595em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "i"
            })]
          })
        })]
      }), ".\nIn a candidate tensor indexed by ", _jsx(_components.code, {
        children: "[i, j]"
      }), ", it broadcasts across rows, not columns.\nAn emission accidentally indexed by ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "i"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "i"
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
                height: "0.6595em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "i"
            })]
          })
        })]
      }), " scores the previous state twice and the\ncurrent state not at all."]
    }), "\n", _jsx(_components.h3, {
      id: "greedy-backtracking",
      children: "Greedy backtracking"
    }), "\n", _jsxs(_components.p, {
      children: ["Choosing ", _jsx(_components.code, {
        children: "argmax(delta[t])"
      }), " at every time step does not recover one connected path.\nSelect the final state once and follow stored predecessors. The result may pass\nsimple tests when emissions dominate, which makes this bug unusually persistent."]
    }), "\n", _jsx(_components.h3, {
      id: "ignoring-sequence-lengths-in-a-batch",
      children: "Ignoring sequence lengths in a batch"
    }), "\n", _jsx(_components.p, {
      children: "If padded time steps run the recurrence, their arbitrary emissions and transitions\ncan replace the valid terminal score. Use a mask to retain the old score when a\nsequence has ended, and begin backtracking at each sequence’s last valid position."
    }), "\n", _jsx(_components.h3, {
      id: "mishandling-impossible-transitions",
      children: "Mishandling impossible transitions"
    }), "\n", _jsxs(_components.p, {
      children: ["For constrained BIO decoding, invalid transitions can be assigned ", _jsx(_components.code, {
        children: "-inf"
      }), ". Be\ncareful when every predecessor of a state is impossible: an entire row may remain\n", _jsx(_components.code, {
        children: "-inf"
      }), ". In mixed-precision code, a large finite negative sentinel is sometimes more\nstable, but it must be low enough never to win."]
    }), "\n", _jsx(_components.h3, {
      id: "forgetting-start-and-stop-scores",
      children: "Forgetting start and stop scores"
    }), "\n", _jsx(_components.p, {
      children: "If the model learned boundary parameters, omitting them at inference changes the\nmodel being decoded. Conversely, do not silently add boundaries to a model trained\nwithout them."
    }), "\n", _jsx(Callout, {
      tone: "warning",
      title: "A useful unit test",
      children: _jsxs(_components.p, {
        children: ["For tiny random instances—say ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsx(_components.mi, {
                    children: "T"
                  }), _jsx(_components.mo, {
                    children: "="
                  }), _jsx(_components.mn, {
                    children: "4"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "T=4"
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
                  height: "0.6833em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.1389em"
                },
                children: "T"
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
                  height: "0.6444em"
                }
              }), _jsx(_components.span, {
                className: "mord",
                children: "4"
              })]
            })]
          })]
        }), " and ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsx(_components.mi, {
                    children: "K"
                  }), _jsx(_components.mo, {
                    children: "="
                  }), _jsx(_components.mn, {
                    children: "3"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "K=3"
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
                  height: "0.6833em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0715em"
                },
                children: "K"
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
                  height: "0.6444em"
                }
              }), _jsx(_components.span, {
                className: "mord",
                children: "3"
              })]
            })]
          })]
        }), "—enumerate all ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsxs(_components.msup, {
                    children: [_jsx(_components.mi, {
                      children: "K"
                    }), _jsx(_components.mi, {
                      children: "T"
                    })]
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "K^T"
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
                  height: "0.8413em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  style: {
                    marginRight: "0.0715em"
                  },
                  children: "K"
                }), _jsx(_components.span, {
                  className: "msupsub",
                  children: _jsx(_components.span, {
                    className: "vlist-t",
                    children: _jsx(_components.span, {
                      className: "vlist-r",
                      children: _jsx(_components.span, {
                        className: "vlist",
                        style: {
                          height: "0.8413em"
                        },
                        children: _jsxs(_components.span, {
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
                              className: "mord mathnormal mtight",
                              style: {
                                marginRight: "0.1389em"
                              },
                              children: "T"
                            })
                          })]
                        })
                      })
                    })
                  })
                })]
              })]
            })
          })]
        }), " paths and\ncompare the winning score and path with Viterbi. This brute-force oracle catches\naxis reversals, boundary mistakes, and broken backtracking before they reach a\nbatched implementation."]
      })
    }), "\n", _jsx(_components.h2, {
      id: "relationship-between-viterbi-and-the-forward-algorithm",
      children: "Relationship between Viterbi and the forward algorithm"
    }), "\n", _jsx(_components.p, {
      children: "Viterbi and the forward algorithm traverse the same dynamic-programming graph. They\ndiffer only in how alternative prefixes are combined."
    }), "\n", _jsx(_components.p, {
      children: "The log-space forward state is"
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
                    children: "α"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "s"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "+"
                }), _jsxs(_components.msub, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      mathvariant: "normal",
                      children: "logsumexp"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    })]
                  }), _jsx(_components.mi, {
                    children: "i"
                  })]
                }), _jsxs(_components.mrow, {
                  children: [_jsx(_components.mo, {
                    fence: "true",
                    children: "["
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "α"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "t"
                      }), _jsx(_components.mo, {
                        children: "−"
                      }), _jsx(_components.mn, {
                        children: "1"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "i"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  }), _jsx(_components.mo, {
                    children: "+"
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "A"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "i"
                      }), _jsx(_components.mi, {
                        children: "j"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    fence: "true",
                    children: "]"
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\alpha_t(j)\n=\ns_t(j,\\mathbf{x})\n+\n\\operatorname{logsumexp}_i\n\\left[\n\\alpha_{t-1}(i)+A_{ij}\n\\right]."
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0037em"
                },
                children: "α"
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
                          marginLeft: "-0.0037em",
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "s"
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2222em"
              }
            }), _jsx(_components.span, {
              className: "mbin",
              children: "+"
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
                height: "1.0361em",
                verticalAlign: "-0.2861em"
              }
            }), _jsxs(_components.span, {
              className: "mop",
              children: [_jsx(_components.span, {
                className: "mop",
                children: _jsx(_components.span, {
                  className: "mord mathrm",
                  children: "logsumexp"
                })
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2175em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.4559em",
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
                        height: "0.2441em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "minner",
              children: [_jsx(_components.span, {
                className: "mopen delimcenter",
                style: {
                  top: "0em"
                },
                children: "["
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  style: {
                    marginRight: "0.0037em"
                  },
                  children: "α"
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
                            marginLeft: "-0.0037em",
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
              }), _jsx(_components.span, {
                className: "mopen",
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsx(_components.span, {
                className: "mbin",
                children: "+"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "A"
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
                className: "mclose delimcenter",
                style: {
                  top: "0em"
                },
                children: "]"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["It aggregates the mass of ", _jsx(_components.strong, {
        children: "all"
      }), " paths ending in ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "j"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "j"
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
                height: "0.854em",
                verticalAlign: "-0.1944em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            })]
          })
        })]
      }), ". At termination,\n", _jsx(_components.code, {
        children: "logsumexp"
      }), " over the final states (plus stop scores) yields\n", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  children: "log"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mi, {
                  children: "Z"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\log Z(\\mathbf{x})"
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
            }), _jsxs(_components.span, {
              className: "mop",
              children: ["lo", _jsx(_components.span, {
                style: {
                  marginRight: "0.0139em"
                },
                children: "g"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0715em"
              },
              children: "Z"
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            })]
          })
        })]
      }), ". Viterbi replaces ", _jsx(_components.code, {
        children: "logsumexp"
      }), " with ", _jsx(_components.code, {
        children: "max"
      }), ", retaining only the\nhighest-scoring path:"]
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
                    children: "δ"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "s"
                  }), _jsx(_components.mi, {
                    children: "t"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "j"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "x"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "+"
                }), _jsxs(_components.munder, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "max"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    })]
                  }), _jsx(_components.mi, {
                    children: "i"
                  })]
                }), _jsxs(_components.mrow, {
                  children: [_jsx(_components.mo, {
                    fence: "true",
                    children: "["
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "δ"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "t"
                      }), _jsx(_components.mo, {
                        children: "−"
                      }), _jsx(_components.mn, {
                        children: "1"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsx(_components.mi, {
                    children: "i"
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  }), _jsx(_components.mo, {
                    children: "+"
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "A"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "i"
                      }), _jsx(_components.mi, {
                        children: "j"
                      })]
                    })]
                  }), _jsx(_components.mo, {
                    fence: "true",
                    children: "]"
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\delta_t(j)\n=\ns_t(j,\\mathbf{x})\n+\n\\max_i\n\\left[\n\\delta_{t-1}(i)+A_{ij}\n\\right]."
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0379em"
                },
                children: "δ"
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
                          marginLeft: "-0.0379em",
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                children: "s"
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
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0572em"
              },
              children: "j"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "x"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2222em"
              }
            }), _jsx(_components.span, {
              className: "mbin",
              children: "+"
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
                height: "1.4777em",
                verticalAlign: "-0.7277em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "0.4306em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-2.3723em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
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
                        top: "-3em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop",
                          children: "max"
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
                      height: "0.7277em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "minner",
              children: [_jsx(_components.span, {
                className: "mopen delimcenter",
                style: {
                  top: "0em"
                },
                children: "["
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  style: {
                    marginRight: "0.0379em"
                  },
                  children: "δ"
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
                            marginLeft: "-0.0379em",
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
              }), _jsx(_components.span, {
                className: "mopen",
                children: "("
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsx(_components.span, {
                className: "mbin",
                children: "+"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2222em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "A"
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
                className: "mclose delimcenter",
                style: {
                  top: "0em"
                },
                children: "]"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["This is sometimes described using semirings. The forward algorithm operates in the\nlog semiring, where path alternatives combine with ", _jsx(_components.code, {
        children: "logsumexp"
      }), "; Viterbi operates in\nthe max-plus semiring, where they combine with ", _jsx(_components.code, {
        children: "max"
      }), ". Both use addition to extend a\npath."]
    }), "\n", _jsx(_components.p, {
      children: "The distinction answers two different questions:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Forward:"
        }), " what total probability mass do all label sequences contribute?"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Viterbi:"
        }), " which single label sequence has the greatest score?"]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "Posterior decoding asks yet another question—choosing labels from marginal\nprobabilities—and need not return the MAP sequence. In a constrained label space,\nindependent marginal choices can even form an invalid transition."
    }), "\n", _jsx(_components.h2, {
      id: "practical-checklist",
      children: "Practical checklist"
    }), "\n", _jsx(_components.p, {
      children: "Before trusting a decoder:"
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsxs(_components.li, {
        children: ["document whether ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "A"
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mi, {
                        children: "i"
                      }), _jsx(_components.mi, {
                        children: "j"
                      })]
                    })]
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "A_{ij}"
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
                  height: "0.9694em",
                  verticalAlign: "-0.2861em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "A"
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
              })]
            })
          })]
        }), " means ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsx(_components.mi, {
                    children: "i"
                  }), _jsx(_components.mo, {
                    children: "→"
                  }), _jsx(_components.mi, {
                    children: "j"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "i\\to j"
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
                  height: "0.6595em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2778em"
                }
              }), _jsx(_components.span, {
                className: "mrel",
                children: "→"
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
                  height: "0.854em",
                  verticalAlign: "-0.1944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              })]
            })]
          })]
        }), " or ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsxs(_components.mrow, {
                  children: [_jsx(_components.mi, {
                    children: "j"
                  }), _jsx(_components.mo, {
                    children: "→"
                  }), _jsx(_components.mi, {
                    children: "i"
                  })]
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "j\\to i"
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
                  height: "0.854em",
                  verticalAlign: "-0.1944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0572em"
                },
                children: "j"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2778em"
                }
              }), _jsx(_components.span, {
                className: "mrel",
                children: "→"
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
                  height: "0.6595em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                children: "i"
              })]
            })]
          })]
        }), ";"]
      }), "\n", _jsx(_components.li, {
        children: "compare against exhaustive enumeration on tiny cases;"
      }), "\n", _jsx(_components.li, {
        children: "test a length-one sequence, where no ordinary transition is used;"
      }), "\n", _jsx(_components.li, {
        children: "test non-zero start and stop scores;"
      }), "\n", _jsx(_components.li, {
        children: "test ties and decide whether deterministic first-index behavior is acceptable;"
      }), "\n", _jsx(_components.li, {
        children: "test batches with different valid lengths;"
      }), "\n", _jsx(_components.li, {
        children: "verify the decoded score by rescoring the returned path directly."
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "The larger lesson extends beyond CRFs. Dynamic programming becomes possible when\nmany histories share the same future-relevant state. Here that state is simply the\nlast label. Once that equivalence is visible, an exponential search becomes a\ncompact table plus a trail of backpointers."
    }), "\n", _jsx(_components.h2, {
      id: "references",
      children: "References"
    }), "\n", _jsx(References, {
      title: "Selected references",
      children: _jsxs(_components.ol, {
        children: ["\n", _jsx(_components.li, {
          children: "Lafferty, McCallum, and Pereira. “Conditional Random Fields: Probabilistic Models for Segmenting and Labeling Sequence Data.” ICML, 2001."
        }), "\n", _jsxs(_components.li, {
          children: ["Sutton and McCallum. “An Introduction to Conditional Random Fields.” ", _jsx(_components.em, {
            children: "Foundations and Trends in Machine Learning"
          }), ", 2012."]
        }), "\n", _jsxs(_components.li, {
          children: ["Viterbi. “Error Bounds for Convolutional Codes and an Asymptotically Optimum Decoding Algorithm.” ", _jsx(_components.em, {
            children: "IEEE Transactions on Information Theory"
          }), ", 1967."]
        }), "\n", _jsxs(_components.li, {
          children: ["Rabiner. “A Tutorial on Hidden Markov Models and Selected Applications in Speech Recognition.” ", _jsx(_components.em, {
            children: "Proceedings of the IEEE"
          }), ", 1989."]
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
